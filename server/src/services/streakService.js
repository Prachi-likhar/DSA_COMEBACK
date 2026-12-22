export function getTodayString(timezone = 'Asia/Kolkata') {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function diffDays(fromDateStr, toDateStr) {
  if (!fromDateStr || !toDateStr) return 0;
  const from = new Date(`${fromDateStr}T00:00:00Z`);
  const to = new Date(`${toDateStr}T00:00:00Z`);
  return Math.max(0, Math.round((to - from) / (1000 * 60 * 60 * 24)));
}

export function computeStreakState(user) {
  const tz = user.preferences?.timezone || 'Asia/Kolkata';
  const today = getTodayString(tz);
  const last = user.streak?.lastActiveDate;

  if (!last) {
    return {
      today,
      current: 0,
      longest: user.streak?.longest || 0,
      freezesAvailable: user.streak?.freezesAvailable ?? 2,
      activeToday: false,
      missedDays: 0,
      isComeback: false,
      canUseFreeze: false,
    };
  }

  const gap = diffDays(last, today);
  const activeToday = gap === 0;
  const missedDays = gap > 1 ? gap - 1 : 0;
  const isComeback = missedDays >= 3;
  const freezesAvailable = user.streak?.freezesAvailable ?? 0;

  return {
    today,
    current: user.streak?.current || 0,
    longest: user.streak?.longest || 0,
    freezesAvailable,
    activeToday,
    missedDays,
    isComeback,
    canUseFreeze: missedDays > 0 && missedDays <= freezesAvailable && !isComeback,
  };
}

export async function recordDailyActivity(user) {
  const state = computeStreakState(user);
  const today = state.today;

  if (state.activeToday) {
    return computeStreakState(user);
  }

  if (state.missedDays === 0) {
    // Either first ever day or consecutive day
    user.streak.current = (user.streak.current || 0) + 1;
  } else if (state.isComeback) {
    // Gentle restart in comeback mode
    user.streak.current = 1;
  } else if (state.missedDays <= user.streak.freezesAvailable) {
    // Auto-spend streak freezes to forgive short breaks
    user.streak.freezesAvailable -= state.missedDays;
    const base = new Date(`${user.streak.lastActiveDate}T00:00:00Z`);
    for (let i = 1; i <= state.missedDays; i += 1) {
      const d = new Date(base);
      d.setUTCDate(d.getUTCDate() + i);
      const ds = d.toISOString().slice(0, 10);
      if (!user.streak.freezesUsedDates.includes(ds)) {
        user.streak.freezesUsedDates.push(ds);
      }
    }
    user.streak.current = (user.streak.current || 0) + 1;
  } else {
    user.streak.current = 1;
  }

  if (user.streak.current > (user.streak.longest || 0)) {
    user.streak.longest = user.streak.current;
  }
  user.streak.lastActiveDate = today;

  // Earn a streak freeze every 7-day milestone (capped at 3)
  if (user.streak.current % 7 === 0 && user.streak.freezesAvailable < 3) {
    user.streak.freezesAvailable += 1;
  }

  await user.save();
  return computeStreakState(user);
}
