const KEY_PREFIX = 'dsa_quest_lc_redirect_';

export function buildLeetCodeUrl(slug) {
  const clean = String(slug || '').trim().replace(/^\/+|\/+$/g, '');
  return clean ? `https://leetcode.com/problems/${clean}/` : null;
}

export function getRedirectRecord(date) {
  if (!date) return null;
  try {
    const raw = localStorage.getItem(`${KEY_PREFIX}${date}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function markRedirectedForDay({ date, taskId, questionId, slug, title }) {
  if (!date) return;
  try {
    localStorage.setItem(
      `${KEY_PREFIX}${date}`,
      JSON.stringify({
        date,
        taskId,
        questionId,
        slug,
        title,
        redirectedAt: new Date().toISOString(),
        feedbackDone: false,
      })
    );
  } catch {
    // ignore storage errors
  }
}

export function markRedirectFeedbackDone(date) {
  const rec = getRedirectRecord(date);
  if (!rec) return;
  try {
    localStorage.setItem(
      `${KEY_PREFIX}${date}`,
      JSON.stringify({ ...rec, feedbackDone: true })
    );
  } catch {
    // ignore storage errors
  }
}

/**
 * Returns the question task to auto-redirect to right after check-in, or null.
 * Rules:
 * - Only once per day (so pressing Back never redirects again)
 * - Never for "No time" (0 min) or revision-only (15 min) days
 * - If today's session has an unfinished lesson, show the lesson first
 */
export function getAutoRedirectTask(session) {
  if (!session?.date || !Array.isArray(session.tasks)) return null;
  if (!session.isComeback && (session.minutesChosen === 0 || session.minutesChosen === 15)) {
    return null;
  }
  const hasUnfinishedLesson = session.tasks.some((t) => t.type === 'lesson' && !t.completed);
  if (hasUnfinishedLesson) return null;
  if (getRedirectRecord(session.date)) return null;

  return (
    session.tasks.find(
      (t) =>
        (t.type === 'question' || t.type === 'challenge') &&
        !t.completed &&
        t.question?.leetcodeSlug
    ) || null
  );
}
