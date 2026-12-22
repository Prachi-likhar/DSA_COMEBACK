import express from 'express';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { requireAdmin } from '../middleware/adminAuth.js';
import {
  parseCsvText,
  extractQuestionSlug,
  isValidHttpUrl,
  normalizeDifficulty,
  normalizeTopicSlug,
} from '../utils/csvParser.js';

const router = express.Router();

// Protect every admin route with ADMIN_SECRET
router.use(requireAdmin);

// Overview for the admin page
router.get('/overview', async (_req, res, next) => {
  try {
    const [topics, taggedQuestionCount, totalQuestionCount] = await Promise.all([
      Topic.find({})
        .sort({ order: 1 })
        .select('slug title stage status order googleReported')
        .lean(),
      Question.countDocuments({
        'googleReported.sourceUrl': { $type: 'string', $regex: /\S/ },
      }),
      Question.countDocuments({}),
    ]);

    res.json({
      topics,
      taggedQuestionCount,
      totalQuestionCount,
    });
  } catch (err) {
    next(err);
  }
});

// CSV import: title, link, topic, difficulty, sourceUrl, year (+ optional acceptanceRate)
router.post('/google-questions/import', async (req, res, next) => {
  try {
    const { csvText } = req.body;
    if (!csvText || !String(csvText).trim()) {
      return res.status(400).json({ error: 'Please paste or upload a CSV file.' });
    }

    const { headers, rows } = parseCsvText(csvText);
    if (headers.length === 0 || rows.length === 0) {
      return res.status(400).json({
        error: 'CSV needs a header row AND at least one question row below it.',
      });
    }
    const required = ['title', 'link', 'topic', 'difficulty', 'sourceurl', 'year'];
    const missing = required.filter((col) => !headers.includes(col));
    if (missing.length > 0) {
      return res.status(400).json({
        error: `Missing required CSV column(s): ${missing.join(', ')}. Expected: title,link,topic,difficulty,sourceUrl,year`,
      });
    }

    const allTopics = await Topic.find({}).select('slug title').lean();
    const topicMap = new Map();
    for (const t of allTopics) {
      topicMap.set(t.slug.toLowerCase(), t.slug);
      topicMap.set(
        t.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
        t.slug
      );
    }

    const seenInCsv = new Set();
    let imported = 0;
    let updated = 0;
    let duplicatesSkipped = 0;
    const invalidRows = [];

    for (const row of rows) {
      const title = String(row.title || '').trim();
      const link = String(row.link || '').trim();
      const rawTopic = String(row.topic || '').trim();
      const diff = normalizeDifficulty(row.difficulty);
      const sourceUrl = String(row.sourceurl || '').trim();
      const rawYear = String(row.year || '').trim();
      const year = rawYear ? Number(rawYear) : null;
      const acceptanceRate = row.acceptancerate ? Number(row.acceptancerate) : 0;

      if (!title || !isValidHttpUrl(link)) {
        invalidRows.push({ line: row.__line, reason: 'Invalid title or link URL.' });
        continue;
      }
      if (!diff) {
        invalidRows.push({ line: row.__line, reason: `Invalid difficulty: "${row.difficulty}".` });
        continue;
      }
      if (sourceUrl && !isValidHttpUrl(sourceUrl)) {
        invalidRows.push({ line: row.__line, reason: `Invalid sourceUrl: "${sourceUrl}".` });
        continue;
      }
      if (rawYear && (!Number.isInteger(year) || year < 2000 || year > 2100)) {
        invalidRows.push({ line: row.__line, reason: `Invalid year: "${rawYear}".` });
        continue;
      }

      const topicSlug = normalizeTopicSlug(rawTopic, topicMap);
      if (!topicSlug) {
        invalidRows.push({ line: row.__line, reason: 'Missing topic.' });
        continue;
      }

      const leetcodeSlug = extractQuestionSlug(link, title);
      if (!leetcodeSlug) {
        invalidRows.push({ line: row.__line, reason: 'Could not derive unique slug from link/title.' });
        continue;
      }

      // Deduplicate inside the CSV itself
      if (seenInCsv.has(leetcodeSlug)) {
        duplicatesSkipped += 1;
        continue;
      }
      seenInCsv.add(leetcodeSlug);

      const existing = await Question.findOne({ leetcodeSlug });
      if (existing) {
        const sameSource = (existing.googleReported?.sourceUrl || '') === sourceUrl;
        const sameYear = (existing.googleReported?.year || null) === (sourceUrl ? year : null);
        if (sameSource && sameYear) {
          duplicatesSkipped += 1;
          continue;
        }
        // Only attach googleReported when a real sourceUrl exists
        existing.googleReported = sourceUrl
          ? { sourceUrl, year }
          : { sourceUrl: '', year: null };
        await existing.save();
        updated += 1;
        continue;
      }

      await Question.create({
        topicSlug,
        title,
        leetcodeSlug,
        leetcodeUrl: link,
        difficulty: diff.difficulty,
        difficultyRank: diff.difficultyRank,
        acceptanceRate: Number.isFinite(acceptanceRate) ? acceptanceRate : 0,
        googleReported: sourceUrl
          ? { sourceUrl, year }
          : { sourceUrl: '', year: null },
      });
      imported += 1;
    }

    res.json({
      imported,
      updated,
      duplicatesSkipped,
      invalidRows,
      totalRows: rows.length,
    });
  } catch (err) {
    next(err);
  }
});

// Manually set or clear googleReported on a topic
router.patch('/topics/:slug/google-tag', async (req, res, next) => {
  try {
    const sourceUrl = String(req.body.sourceUrl || '').trim();
    const rawYear = req.body.year;
    const year = rawYear !== '' && rawYear !== null && rawYear !== undefined ? Number(rawYear) : null;

    if (sourceUrl && !isValidHttpUrl(sourceUrl)) {
      return res.status(400).json({ error: 'sourceUrl must be a valid http(s) URL.' });
    }
    if (sourceUrl && year !== null && (!Number.isInteger(year) || year < 2000 || year > 2100)) {
      return res.status(400).json({ error: 'Year must be a valid 4-digit year.' });
    }

    const topic = await Topic.findOneAndUpdate(
      { slug: req.params.slug },
      {
        $set: {
          googleReported: sourceUrl
            ? { sourceUrl, year }
            : { sourceUrl: '', year: null },
        },
      },
      { new: true }
    ).select('slug title googleReported');

    if (!topic) return res.status(404).json({ error: 'Topic not found.' });
    res.json({ topic });
  } catch (err) {
    next(err);
  }
});

// Manually set or clear googleReported on a question
router.patch('/questions/:id/google-tag', async (req, res, next) => {
  try {
    const sourceUrl = String(req.body.sourceUrl || '').trim();
    const rawYear = req.body.year;
    const year = rawYear !== '' && rawYear !== null && rawYear !== undefined ? Number(rawYear) : null;

    if (sourceUrl && !isValidHttpUrl(sourceUrl)) {
      return res.status(400).json({ error: 'sourceUrl must be a valid http(s) URL.' });
    }

    const question = await Question.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          googleReported: sourceUrl
            ? { sourceUrl, year }
            : { sourceUrl: '', year: null },
        },
      },
      { new: true }
    );

    if (!question) return res.status(404).json({ error: 'Question not found.' });
    res.json({ question });
  } catch (err) {
    next(err);
  }
});

export default router;
