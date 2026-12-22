import { Question } from '../models/Question.js';
import { UserQuestionAttempt } from '../models/UserQuestionAttempt.js';

export const STAGE_RANK = {
  unplaced: 1,
  Beginner: 1,
  Explorer: 2,
  Builder: 3,
  Challenger: 4,
};

export function hasGoogleSource(item) {
  return Boolean(item?.googleReported?.sourceUrl && String(item.googleReported.sourceUrl).trim());
}

export function sortQuestionsForFocus(questions) {
  // 1. Difficulty ascending (Easy -> Medium -> Hard)
  // 2. Tagged ("Reported by candidates" with sourceUrl) first
  // 3. Acceptance rate descending (higher first)
  return [...questions].sort((a, b) => {
    if (a.difficultyRank !== b.difficultyRank) {
      return a.difficultyRank - b.difficultyRank;
    }
    const aTagged = hasGoogleSource(a) ? 1 : 0;
    const bTagged = hasGoogleSource(b) ? 1 : 0;
    if (aTagged !== bTagged) {
      return bTagged - aTagged;
    }
    return (b.acceptanceRate || 0) - (a.acceptanceRate || 0);
  });
}

export async function getSortedQuestionsForUser(userId, unlockedSlugs, filterTopic = null) {
  const query = filterTopic
    ? { topicSlug: filterTopic }
    : { topicSlug: { $in: unlockedSlugs } };

  const [rawQuestions, attempts] = await Promise.all([
    Question.find(query).lean(),
    UserQuestionAttempt.find({ userId }).sort({ solvedAt: -1 }).lean(),
  ]);

  const questions = sortQuestionsForFocus(rawQuestions);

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
      isGoogleReported: hasGoogleSource(q),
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
      reason = hasGoogleSource(recommended)
        ? 'Warm-up pick — also marked Reported by candidates for your stage.'
        : 'Friendly warm-up: highest acceptance rate in your unlocked topics.';
    } else if (
      lastAttempt.feeling === 'Struggled' ||
      (lastAttempt.feeling === 'Okay' && lastAttempt.usedHints)
    ) {
      const sameTopicEasy = unsolved.find(
        (q) => q.topicSlug === lastAttempt.topicSlug && q.difficultyRank === 1
      );
      recommended = sameTopicEasy || unsolved.find((q) => q.difficultyRank === 1) || unsolved[0];
      reason = 'Taking a gentler step after your last tricky solve to build confidence.';
    } else if (lastAttempt.feeling === 'Easy' && !lastAttempt.usedHints) {
      const nextStep =
        unsolved.find((q) => q.topicSlug === lastAttempt.topicSlug && q.difficultyRank === 2) ||
        unsolved.find((q) => q.difficultyRank === 2) ||
        unsolved[0];
      recommended = nextStep;
      reason = 'You cruised through the last one without hints — ready for a slight step up!';
    } else {
      recommended = unsolved.find((q) => q.topicSlug === lastAttempt.topicSlug) || unsolved[0];
      reason = 'Keeping a steady rhythm on your current topic.';
    }
  } else if (enriched.length > 0) {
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
