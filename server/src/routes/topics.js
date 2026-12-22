import express from 'express';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { UserTopicProgress } from '../models/UserTopicProgress.js';
import { requireUser } from '../middleware/auth.js';
import {
  getMasteryBreakdown,
  canCompleteDelayedRevision,
  syncCoveredFlag,
} from '../services/mastery.js';
import { getSortedQuestionsForUser } from '../services/questionPicker.js';
import { recordDailyActivity } from '../services/streakService.js';

const router = express.Router();

// All 27 topics for the Quest Map with user mastery status
router.get('/', requireUser, async (req, res, next) => {
  try {
    const [topics, progresses] = await Promise.all([
      Topic.find({}).sort({ order: 1 }).lean(),
      UserTopicProgress.find({ userId: req.user._id }).lean(),
    ]);

    const pMap = new Map(progresses.map((p) => [p.topicSlug, p]));

    const result = topics.map((t) => {
      const p = pMap.get(t.slug) || null;
      const mastery = getMasteryBreakdown(p);
      return {
        slug: t.slug,
        title: t.title,
        order: t.order,
        stage: t.stage,
        status: t.status,
        shortTagline: t.shortTagline,
        prerequisites: t.prerequisites,
        mastery,
        whatILearned: p?.whatILearned || '',
        googleReported: t.googleReported?.sourceUrl
          ? { sourceUrl: t.googleReported.sourceUrl, year: t.googleReported.year || null }
          : null,
      };
    });

    res.json({ topics: result });
  } catch (err) {
    next(err);
  }
});

// Offline-ready bundle of all revision cards (for IndexedDB sync)
router.get('/cards', requireUser, async (req, res, next) => {
  try {
    const [topics, progresses] = await Promise.all([
      Topic.find({ status: 'available' }).sort({ order: 1 }).lean(),
      UserTopicProgress.find({ userId: req.user._id }).lean(),
    ]);

    const pMap = new Map(progresses.map((p) => [p.topicSlug, p]));
    const cards = topics.map((t) => {
      const p = pMap.get(t.slug) || null;
      return {
        slug: t.slug,
        title: t.title,
        order: t.order,
        stage: t.stage,
        shortTagline: t.shortTagline,
        revisionCard: t.revisionCard,
        whatILearned: p?.whatILearned || t.revisionCard?.defaultTakeaway || '',
        revisionSolvedAfter3Days: Boolean(p?.revisionSolvedAfter3Days),
        canMarkDelayedRevision: canCompleteDelayedRevision(p),
        lastRevisionAt: p?.lastRevisionAt || null,
        updatedAt: t.updatedAt,
      };
    });

    res.json({ cards, syncedAt: new Date().toISOString() });
  } catch (err) {
    next(err);
  }
});

// Single topic detail (lesson + quiz without leaking answers + questions + mastery)
router.get('/:slug', requireUser, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug }).lean();
    if (!topic) return res.status(404).json({ error: 'Topic not found' });

    const progress = await UserTopicProgress.findOne({
      userId: req.user._id,
      topicSlug: topic.slug,
    }).lean();

    const { questions } = await getSortedQuestionsForUser(
      req.user._id,
      [topic.slug],
      topic.slug
    );

    const mastery = getMasteryBreakdown(progress);
    const quizPublic = (topic.quiz || []).map(({ questionId, prompt, options }) => ({
      questionId,
      prompt,
      options,
    }));

    res.json({
      topic: {
        slug: topic.slug,
        title: topic.title,
        order: topic.order,
        stage: topic.stage,
        status: topic.status,
        shortTagline: topic.shortTagline,
        prerequisites: topic.prerequisites,
        lesson: topic.lesson,
        quiz: quizPublic,
        revisionCard: topic.revisionCard,
        googleReported: topic.googleReported?.sourceUrl
          ? { sourceUrl: topic.googleReported.sourceUrl, year: topic.googleReported.year || null }
          : null,
      },
      questions,
      mastery,
      whatILearned: progress?.whatILearned || topic.revisionCard?.defaultTakeaway || '',
      canMarkDelayedRevision: canCompleteDelayedRevision(progress),
      lastRevisionAt: progress?.lastRevisionAt || null,
    });
  } catch (err) {
    next(err);
  }
});

// Mark lesson as read
router.post('/:slug/lesson-read', requireUser, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug }).lean();
    if (!topic) return res.status(404).json({ error: 'Topic not found' });

    let progress = await UserTopicProgress.findOne({
      userId: req.user._id,
      topicSlug: topic.slug,
    });
    if (!progress) {
      progress = new UserTopicProgress({
        userId: req.user._id,
        topicSlug: topic.slug,
        firstActivityAt: new Date(),
      });
    }
    if (!progress.lessonRead) {
      progress.lessonRead = true;
      progress.lessonReadAt = new Date();
    }
    if (!progress.firstActivityAt) {
      progress.firstActivityAt = new Date();
    }
    const mastery = syncCoveredFlag(progress);
    await progress.save();
    const streak = await recordDailyActivity(req.user);

    res.json({ mastery, streak });
  } catch (err) {
    next(err);
  }
});

// Submit quiz answers (supports full 5-question quiz OR 3-question daily mini-quiz)
router.post('/:slug/quiz', requireUser, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug }).lean();
    if (!topic) return res.status(404).json({ error: 'Topic not found' });

    const answers = req.body.answers || {};
    const subsetIds = Array.isArray(req.body.questionIds) ? req.body.questionIds : null;
    const quizItems = subsetIds
      ? topic.quiz.filter((q) => subsetIds.includes(q.questionId))
      : topic.quiz;

    let score = 0;
    const feedback = quizItems.map((q) => {
      const picked = Number(answers[q.questionId]);
      const isCorrect = picked === q.correctIndex;
      if (isCorrect) score += 1;
      return {
        questionId: q.questionId,
        picked,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    let progress = await UserTopicProgress.findOne({
      userId: req.user._id,
      topicSlug: topic.slug,
    });
    if (!progress) {
      progress = new UserTopicProgress({
        userId: req.user._id,
        topicSlug: topic.slug,
        firstActivityAt: new Date(),
      });
    }
    if (!progress.firstActivityAt) progress.firstActivityAt = new Date();

    progress.quizAttempts.push({ score, total: quizItems.length, answeredAt: new Date() });
    if (score > progress.bestQuizScore) {
      progress.bestQuizScore = score;
    }

    const mastery = syncCoveredFlag(progress);
    await progress.save();
    const streak = await recordDailyActivity(req.user);

    res.json({
      score,
      total: quizItems.length,
      feedback,
      mastery,
      streak,
    });
  } catch (err) {
    next(err);
  }
});

// Update personal "What I learned" note on a revision card
router.patch('/:slug/card', requireUser, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug }).lean();
    if (!topic) return res.status(404).json({ error: 'Topic not found' });

    const text = String(req.body.whatILearned || '').trim().slice(0, 1000);
    const progress = await UserTopicProgress.findOneAndUpdate(
      { userId: req.user._id, topicSlug: topic.slug },
      {
        $set: { whatILearned: text },
        $setOnInsert: { firstActivityAt: new Date() },
      },
      { upsert: true, new: true }
    );

    res.json({ whatILearned: progress.whatILearned });
  } catch (err) {
    next(err);
  }
});

// Mark a revision card as reviewed (checks 3+ day mastery rule)
router.post('/:slug/revision-done', requireUser, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug }).lean();
    if (!topic) return res.status(404).json({ error: 'Topic not found' });

    let progress = await UserTopicProgress.findOne({
      userId: req.user._id,
      topicSlug: topic.slug,
    });
    if (!progress) {
      progress = new UserTopicProgress({
        userId: req.user._id,
        topicSlug: topic.slug,
        firstActivityAt: new Date(),
      });
    }

    const qualifiedFor3DayRule = canCompleteDelayedRevision(progress);
    if (qualifiedFor3DayRule) {
      progress.revisionSolvedAfter3Days = true;
    }
    progress.lastRevisionAt = new Date();
    const mastery = syncCoveredFlag(progress);
    await progress.save();
    const streak = await recordDailyActivity(req.user);

    res.json({
      qualifiedFor3DayRule,
      message: qualifiedFor3DayRule
        ? 'Awesome! Delayed revision counted toward mastering this topic.'
        : 'Revision logged! Come back 3+ days after your first study to complete the mastery check.',
      mastery,
      streak,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
