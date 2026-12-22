import express from 'express';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { UserQuestionAttempt } from '../models/UserQuestionAttempt.js';
import { UserTopicProgress } from '../models/UserTopicProgress.js';
import { requireUser } from '../middleware/auth.js';
import { getSortedQuestionsForUser, STAGE_RANK } from '../services/questionPicker.js';
import { canCompleteDelayedRevision, syncCoveredFlag } from '../services/mastery.js';
import { recordDailyActivity } from '../services/streakService.js';

const router = express.Router();

// Sorted LeetCode links for unlocked topics matching student's stage + adaptive "Up Next" pick
// Returns a few at a time (default limit=5) to avoid overwhelming students
router.get('/', requireUser, async (req, res, next) => {
  try {
    const topicFilter = req.query.topic ? String(req.query.topic) : null;
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 5));
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const userRank = STAGE_RANK[req.user.stage] || 1;

    const allAvailable = await Topic.find({ status: 'available' })
      .sort({ order: 1 })
      .select('slug title order stage googleReported')
      .lean();

    const availableTopics = allAvailable.filter(
      (t) => (STAGE_RANK[t.stage] || 1) <= userRank
    );
    const unlockedSlugs = availableTopics.map((t) => t.slug);

    const data = await getSortedQuestionsForUser(
      req.user._id,
      unlockedSlugs,
      topicFilter && topicFilter !== 'all' && unlockedSlugs.includes(topicFilter)
        ? topicFilter
        : null
    );

    const totalCount = data.questions.length;
    const pageQuestions = data.questions.slice(offset, offset + limit);

    res.json({
      topics: availableTopics,
      questions: pageQuestions,
      totalCount,
      limit,
      offset,
      hasMore: offset + pageQuestions.length < totalCount,
      recommended: data.recommended,
      reason: data.reason,
      lastAttempt: data.lastAttempt,
    });
  } catch (err) {
    next(err);
  }
});

// Mark a question solved with feeling (Easy / Okay / Struggled) & usedHints
router.post('/:id/attempt', requireUser, async (req, res, next) => {
  try {
    const { feeling, usedHints = false, isRevision = false } = req.body;
    if (!['Easy', 'Okay', 'Struggled'].includes(feeling)) {
      return res.status(400).json({ error: 'Please pick Easy, Okay, or Struggled.' });
    }

    const question = await Question.findById(req.params.id).lean();
    if (!question) return res.status(404).json({ error: 'Question not found' });

    const attempt = await UserQuestionAttempt.create({
      userId: req.user._id,
      questionId: question._id,
      topicSlug: question.topicSlug,
      feeling,
      usedHints: Boolean(usedHints),
      isRevision: Boolean(isRevision),
      solvedAt: new Date(),
    });

    // Recount unique solved & without-hints for mastery accuracy
    const topicAttempts = await UserQuestionAttempt.find({
      userId: req.user._id,
      topicSlug: question.topicSlug,
    }).lean();

    const uniqueSolved = new Set();
    const uniqueNoHints = new Set();
    for (const a of topicAttempts) {
      const qid = String(a.questionId);
      uniqueSolved.add(qid);
      if (!a.usedHints) uniqueNoHints.add(qid);
    }

    let progress = await UserTopicProgress.findOne({
      userId: req.user._id,
      topicSlug: question.topicSlug,
    });
    if (!progress) {
      progress = new UserTopicProgress({
        userId: req.user._id,
        topicSlug: question.topicSlug,
        firstActivityAt: new Date(),
      });
    }
    if (!progress.firstActivityAt) progress.firstActivityAt = new Date();
    progress.solvedCount = uniqueSolved.size;
    progress.solvedWithoutHintsCount = uniqueNoHints.size;

    if (isRevision && canCompleteDelayedRevision(progress)) {
      progress.revisionSolvedAfter3Days = true;
      progress.lastRevisionAt = new Date();
    }

    const mastery = syncCoveredFlag(progress);
    await progress.save();
    const streak = await recordDailyActivity(req.user);

    // Return updated adaptive recommendation immediately
    const availableTopics = await Topic.find({ status: 'available' })
      .select('slug')
      .lean();
    const nextPick = await getSortedQuestionsForUser(
      req.user._id,
      availableTopics.map((t) => t.slug)
    );

    res.status(201).json({
      attempt,
      mastery,
      streak,
      nextRecommended: nextPick.recommended,
      nextReason: nextPick.reason,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
