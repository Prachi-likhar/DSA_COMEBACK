import { Question } from '../models/Question.js';
import { UserQuestionAttempt } from '../models/UserQuestionAttempt.js';

export async function getSortedQuestionsForUser(userId, unlockedSlugs, filterTopic = null) {
  const query = filterTopic
    ? { topicSlug: filterTopic }
    : { topicSlug: { $in: unlockedSlugs } };

  const [questions, attempts] = await Promise.all([
    Question.find(query).sort({ difficultyRank: 1, acceptanceRate: -1 }).lean(),
    UserQuestionAttempt.find({ userId }).sort({ solvedAt: -1 }).lean(),
  ]);

  const latestByQuestion = new Map();
  const attemptCountByQuestion = new Map();
  for (const a of attempts) {
    const key = String(a.questionId);
    if (!latestByQuestion.has(key)) {
      latestByQuestion.set(key, a);
    }
    attemptCountByQuestion.set(key, (attemptCountByQuestion.get(key) || 0) + 1);
  }

  const enriched = questions.map((q) => {
    const latest = latestByQuestion.get(String(q._id)) || null;
    return {
      ...q,
      solved: Boolean(latest),
      attemptCount: attemptCountByQuestion.get(String(q._id)) || 0,
      lastAttempt: latest
        ? {
            feeling: latest.feeling,
            usedHints: latest.usedHints,
            solvedAt: latest.solvedAt,
          }
        : null,
    };
  });

  // Determine adapted "Up Next" recommendation based on most recent feeling + hints
  const lastAttempt = attempts[0] || null;
  let recommended = null;
  let reason = 'Start with the highest-acceptance Easy problem.';

  const unsolved = enriched.filter((q) => !q.solved);
  if (unsolved.length > 0) {
    if (!lastAttempt) {
      recommended = unsolved[0];
      reason = 'Friendly warm-up: highest acceptance rate in your unlocked topics.';
    } else if (lastAttempt.feeling === 'Struggled' || (lastAttempt.feeling === 'Okay' && lastAttempt.usedHints)) {
      // Drop down or stay gentle in same topic / easy high acceptance
      const sameTopicEasy = unsolved.find(
        (q) => q.topicSlug === lastAttempt.topicSlug && q.difficultyRank === 1
      );
      recommended = sameTopicEasy || unsolved.find((q) => q.difficultyRank === 1) || unsolved[0];
      reason = 'Taking a gentler step after your last tricky solve to build confidence.';
    } else if (lastAttempt.feeling === 'Easy' && !lastAttempt.usedHints) {
      // Step up slightly (same topic medium, or next unsolved)
      const nextStep =
        unsolved.find((q) => q.topicSlug === lastAttempt.topicSlug && q.difficultyRank === 2) ||
        unsolved.find((q) => q.difficultyRank === 2) ||
        unsolved[0];
      recommended = nextStep;
      reason = 'You cruised through the last one without hints — ready for a slight step up!';
    } else {
      // Steady pace
      recommended =
        unsolved.find((q) => q.topicSlug === lastAttempt.topicSlug) || unsolved[0];
      reason = 'Keeping a steady rhythm on your current topic.';
    }
  } else if (enriched.length > 0) {
    // Everything solved: recommend oldest solved for revision
    recommended = [...enriched].sort(
      (a, b) => new Date(a.lastAttempt?.solvedAt || 0) - new Date(b.lastAttempt?.solvedAt || 0)
    )[0];
    reason = 'You solved all listed problems here — great time for a quick revision!';
  }

  return {
    questions: enriched,
    recommended,
    reason,
    lastAttempt: lastAttempt
      ? {
          topicSlug: lastAttempt.topicSlug,
          feeling: lastAttempt.feeling,
          usedHints: lastAttempt.usedHints,
        }
      : null,
  };
}
