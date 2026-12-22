import express from 'express';
import { DailySession } from '../models/DailySession.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { requireUser } from '../middleware/auth.js';
import { computeStreakState, recordDailyActivity } from '../services/streakService.js';
import { buildDailyPlan } from '../services/planBuilder.js';
import { STAGE_RANK, hasGoogleSource } from '../services/questionPicker.js';

const router = express.Router();

async function hydrateSession(session) {
  if (!session) return null;
  const slugs = [...new Set(session.tasks.map((t) => t.topicSlug).filter(Boolean))];
  const qIds = session.tasks.map((t) => t.questionId).filter(Boolean);

  const [topics, questions] = await Promise.all([
    Topic.find({ slug: { $in: slugs } }).lean(),
    Question.find({ _id: { $in: qIds } }).lean(),
  ]);

  const topicMap = new Map(topics.map((t) => [t.slug, t]));
  const questionMap = new Map(questions.map((q) => [String(q._id), q]));

  const hydratedTasks = session.tasks.map((task) => {
    const t = topicMap.get(task.topicSlug);
    const q = task.questionId ? questionMap.get(String(task.questionId)) : null;
    const base = {
      id: task.id,
      type: task.type,
      title: task.title,
      subtitle: task.subtitle,
      topicSlug: task.topicSlug,
      topicTitle: t?.title || task.topicSlug,
      completed: task.completed,
      completedAt: task.completedAt,
    };

    if (task.type === 'intro') {
      base.content = {
        summary: t?.lesson?.introSummary || '',
        whyLearning: t?.revisionCard?.whyLearning || '',
      };
    } else if (task.type === 'summary' || task.type === 'revision') {
      base.content = {
        keyIdea: t?.revisionCard?.keyIdea || '',
        patternToSpot: t?.revisionCard?.patternToSpot || '',
        cppExample: t?.revisionCard?.cppExample || '',
        commonMistakes: t?.revisionCard?.commonMistakes || [],
        whyLearning: t?.revisionCard?.whyLearning || '',
      };
    } else if (task.type === 'lesson') {
      base.content = {
        title: t?.lesson?.title || t?.title || '',
        estimatedMinutes: t?.lesson?.estimatedMinutes || 10,
        sections: t?.lesson?.sections || [],
      };
    } else if (task.type === 'quiz') {
      base.content = {
        questions: (t?.quiz || []).slice(0, 3).map(({ questionId, prompt, options }) => ({
          questionId,
          prompt,
          options,
        })),
      };
    } else if ((task.type === 'question' || task.type === 'challenge') && q) {
      base.question = q;
    }

    return base;
  });

  return {
    id: session._id,
    date: session.date,
    minutesChosen: session.minutesChosen,
    isComeback: session.isComeback,
    completed: session.completed,
    completedAt: session.completedAt,
    tasks: hydratedTasks,
  };
}

// Get today's status & existing session if created
router.get('/today', requireUser, async (req, res, next) => {
  try {
    const streak = computeStreakState(req.user);
    const userRank = STAGE_RANK[req.user.stage] || 1;
    const [session, availableTopics] = await Promise.all([
      DailySession.findOne({
        userId: req.user._id,
        date: streak.today,
      }).lean(),
      Topic.find({ status: 'available' })
        .sort({ order: 1 })
        .select('slug title stage googleReported')
        .lean(),
    ]);

    const taggedTopics = availableTopics
      .filter((t) => (STAGE_RANK[t.stage] || 1) <= userRank && hasGoogleSource(t))
      .map((t) => ({
        slug: t.slug,
        title: t.title,
        sourceUrl: t.googleReported.sourceUrl,
        year: t.googleReported.year || null,
      }));

    res.json({
      streak,
      session: await hydrateSession(session),
      googleFocusReminder:
        taggedTopics.length > 0
          ? {
              topics: taggedTopics,
              message: `Reported by candidates in your stage: ${taggedTopics
                .map((t) => t.title)
                .join(', ')}.`,
            }
          : null,
    });
  } catch (err) {
    next(err);
  }
});

// Create or refresh today's session from chosen time (or forced Comeback Mode)
router.post('/start', requireUser, async (req, res, next) => {
  try {
    const streak = computeStreakState(req.user);
    const rawMin = Number(req.body.minutes ?? 30);
    const validMinutes = [0, 15, 30, 60, 120].includes(rawMin) ? rawMin : 30;
    const isComeback = streak.isComeback;

    const tasks = await buildDailyPlan(req.user, validMinutes, isComeback);

    const session = await DailySession.findOneAndUpdate(
      { userId: req.user._id, date: streak.today },
      {
        $set: {
          minutesChosen: isComeback ? 0 : validMinutes,
          isComeback,
          tasks,
          completed: false,
          completedAt: null,
        },
      },
      { upsert: true, new: true }
    ).lean();

    res.status(201).json({
      streak,
      session: await hydrateSession(session),
    });
  } catch (err) {
    next(err);
  }
});

// Mark an individual task inside today's session complete
router.post('/task/:taskId/complete', requireUser, async (req, res, next) => {
  try {
    const streakBefore = computeStreakState(req.user);
    const session = await DailySession.findOne({
      userId: req.user._id,
      date: streakBefore.today,
    });
    if (!session) {
      return res.status(404).json({ error: 'No active session for today yet.' });
    }

    const task = session.tasks.find((t) => t.id === req.params.taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found in today’s session.' });
    }

    task.completed = true;
    task.completedAt = new Date();

    const allDone = session.tasks.every((t) => t.completed);
    if (allDone && !session.completed) {
      session.completed = true;
      session.completedAt = new Date();
    }
    await session.save();

    // Completing any task (even a 0-min summary!) keeps the streak alive
    const streak = await recordDailyActivity(req.user);

    res.json({
      streak,
      session: await hydrateSession(session.toObject()),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
