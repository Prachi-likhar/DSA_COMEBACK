const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export function getMasteryBreakdown(progress) {
  const lessonDone = Boolean(progress?.lessonRead);
  const quizScore = progress?.bestQuizScore || 0;
  const quizDone = quizScore >= 4;
  const solvedCount = progress?.solvedCount || 0;
  const solvedNoHints = progress?.solvedWithoutHintsCount || 0;
  const practiceDone = solvedCount >= 5 && solvedNoHints >= 2;
  const revisionDone = Boolean(progress?.revisionSolvedAfter3Days);

  const covered = lessonDone && quizDone && practiceDone && revisionDone;

  return {
    lessonDone,
    quizScore,
    quizTarget: 4,
    quizDone,
    solvedCount,
    solvedTarget: 5,
    solvedWithoutHintsCount: solvedNoHints,
    solvedWithoutHintsTarget: 2,
    practiceDone,
    revisionDone,
    covered,
    completedChecks: [lessonDone, quizDone, practiceDone, revisionDone].filter(Boolean).length,
    totalChecks: 4,
  };
}

export function canCompleteDelayedRevision(progress) {
  if (!progress?.firstActivityAt && !progress?.lessonReadAt) return false;
  const anchor = progress.lessonReadAt || progress.firstActivityAt;
  return Date.now() - new Date(anchor).getTime() >= THREE_DAYS_MS;
}

export function syncCoveredFlag(progress) {
  const breakdown = getMasteryBreakdown(progress);
  if (breakdown.covered && !progress.covered) {
    progress.covered = true;
    progress.coveredAt = new Date();
  }
  return breakdown;
}
