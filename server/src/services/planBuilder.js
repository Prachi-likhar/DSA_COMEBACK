import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { UserTopicProgress } from '../models/UserTopicProgress.js';
import { getSortedQuestionsForUser } from './questionPicker.js';

export async function buildDailyPlan(user, minutesChosen, isComeback = false) {
  const availableTopics = await Topic.find({ status: 'available' })
    .sort({ order: 1 })
    .lean();
  const progresses = await UserTopicProgress.find({ userId: user._id }).lean();
  const progressMap = new Map(progresses.map((p) => [p.topicSlug, p]));

  const touchedTopics = availableTopics.filter((t) => {
    const p = progressMap.get(t.slug);
    return p && (p.lessonRead || p.solvedCount > 0 || p.quizAttempts?.length > 0);
  });

  // Next active topic (first not covered)
  const activeTopic =
    availableTopics.find((t) => !progressMap.get(t.slug)?.covered) || availableTopics[0];
  const reviewTopic = touchedTopics[touchedTopics.length - 1] || null;
  const availableSlugs = availableTopics.map((t) => t.slug);

  const tasks = [];

  // Comeback mode: 1 very easy question, zero backlog
  if (isComeback) {
    const veryEasy =
      (await Question.findOne({ isVeryEasy: true, topicSlug: { $in: availableSlugs } })
        .sort({ acceptanceRate: -1 })
        .lean()) ||
      (await Question.findOne({ difficultyRank: 1, topicSlug: { $in: availableSlugs } })
        .sort({ acceptanceRate: -1 })
        .lean());

    tasks.push({
      id: 'comeback-1',
      type: 'question',
      title: veryEasy ? `Warm-up: ${veryEasy.title}` : 'Warm-up practice',
      subtitle: 'Welcome back! Just one super easy win today — no backlog.',
      topicSlug: veryEasy?.topicSlug || activeTopic.slug,
      questionId: veryEasy?._id || null,
      completed: false,
    });
    return tasks;
  }

  const { questions, recommended } = await getSortedQuestionsForUser(user._id, availableSlugs);
  const unsolved = questions.filter((q) => !q.solved);
  const pickUnsolved = (count, excludeIds = new Set()) => {
    const picks = [];
    for (const q of unsolved) {
      if (excludeIds.has(String(q._id))) continue;
      picks.push(q);
      excludeIds.add(String(q._id));
      if (picks.length >= count) break;
    }
    return picks;
  };

  if (minutesChosen === 0) {
    if (reviewTopic) {
      tasks.push({
        id: 't-summary',
        type: 'summary',
        title: `2-min summary: ${reviewTopic.title}`,
        subtitle: 'Quick refresher to keep your streak alive today.',
        topicSlug: reviewTopic.slug,
        completed: false,
      });
    } else {
      tasks.push({
        id: 't-intro',
        type: 'intro',
        title: `Tiny intro: ${activeTopic.title}`,
        subtitle: 'Your first 2-minute peek into DSA Quest — keeps your streak going!',
        topicSlug: activeTopic.slug,
        completed: false,
      });
    }
    return tasks;
  }

  if (minutesChosen === 15) {
    tasks.push({
      id: 't-summary-or-intro',
      type: reviewTopic ? 'summary' : 'intro',
      title: reviewTopic
        ? `Quick summary: ${reviewTopic.title}`
        : `Tiny intro: ${activeTopic.title}`,
      subtitle: reviewTopic
        ? 'Review the key idea before your mini-quiz.'
        : 'Read this quick 2-minute intro first.',
      topicSlug: (reviewTopic || activeTopic).slug,
      completed: false,
    });
    tasks.push({
      id: 't-quiz-3',
      type: 'quiz',
      title: `3-question mini quiz: ${(reviewTopic || activeTopic).title}`,
      subtitle: 'Quick check to lock the concept in.',
      topicSlug: (reviewTopic || activeTopic).slug,
      completed: false,
    });
    return tasks;
  }

  if (minutesChosen === 30) {
    const used = new Set();
    const q1 = recommended || pickUnsolved(1, used)[0];
    if (q1) {
      used.add(String(q1._id));
      tasks.push({
        id: 't-q1',
        type: 'question',
        title: `Practice: ${q1.title}`,
        subtitle: `${q1.difficulty} · ${q1.acceptanceRate}% acceptance`,
        topicSlug: q1.topicSlug,
        questionId: q1._id,
        completed: false,
      });
    }
    tasks.push({
      id: 't-rev',
      type: reviewTopic ? 'revision' : 'intro',
      title: reviewTopic
        ? `Revision card: ${reviewTopic.title}`
        : `Tiny intro: ${activeTopic.title}`,
      subtitle: reviewTopic
        ? 'Skim the pattern and common mistakes.'
        : 'Get warmed up with your first topic card.',
      topicSlug: (reviewTopic || activeTopic).slug,
      completed: false,
    });
    return tasks;
  }

  if (minutesChosen === 60) {
    tasks.push({
      id: 't-lesson',
      type: 'lesson',
      title: `Short lesson: ${activeTopic.title}`,
      subtitle: `${activeTopic.lesson?.estimatedMinutes || 10} min read`,
      topicSlug: activeTopic.slug,
      completed: false,
    });
    const used = new Set();
    const picks = pickUnsolved(2, used);
    picks.forEach((q, idx) => {
      tasks.push({
        id: `t-q-${idx + 1}`,
        type: 'question',
        title: `Practice ${idx + 1}: ${q.title}`,
        subtitle: `${q.difficulty} · ${q.acceptanceRate}% acceptance`,
        topicSlug: q.topicSlug,
        questionId: q._id,
        completed: false,
      });
    });
    return tasks;
  }

  // 120+ min: lesson + 3 questions + 1 challenge
  tasks.push({
    id: 't-lesson',
    type: 'lesson',
    title: `Lesson: ${activeTopic.title}`,
    subtitle: `${activeTopic.lesson?.estimatedMinutes || 12} min read`,
    topicSlug: activeTopic.slug,
    completed: false,
  });

  const used = new Set();
  const picks = pickUnsolved(3, used);
  picks.forEach((q, idx) => {
    tasks.push({
      id: `t-q-${idx + 1}`,
      type: 'question',
      title: `Practice ${idx + 1}: ${q.title}`,
      subtitle: `${q.difficulty} · ${q.acceptanceRate}% acceptance`,
      topicSlug: q.topicSlug,
      questionId: q._id,
      completed: false,
    });
  });

  const challenge =
    (await Question.findOne({
      isChallenge: true,
      _id: { $nin: Array.from(used) },
      topicSlug: { $in: availableSlugs },
    })
      .sort({ difficultyRank: 1, acceptanceRate: -1 })
      .lean()) || pickUnsolved(1, used)[0];

  if (challenge) {
    tasks.push({
      id: 't-challenge',
      type: 'challenge',
      title: `Challenge: ${challenge.title}`,
      subtitle: `${challenge.difficulty} · Stretch your thinking!`,
      topicSlug: challenge.topicSlug,
      questionId: challenge._id,
      completed: false,
    });
  }

  return tasks;
}
