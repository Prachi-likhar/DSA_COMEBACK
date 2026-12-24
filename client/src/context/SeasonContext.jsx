import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import {
  SEASONS,
  SEASON_ORDER,
  applySeasonCssVars,
  computeSeasonUnlocks,
  getSeasonIdForStage,
} from '../theme/seasons.js';

const SeasonContext = createContext(null);
const STORAGE_KEY = 'dsa_quest_active_season';

export function SeasonProvider({ children }) {
  const { user } = useAuth();
  const [topicsSnapshot, setTopicsSnapshot] = useState([]);
  const [manualSeason, setManualSeason] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved && SEASON_ORDER.includes(saved) ? saved : null;
    } catch {
      return null;
    }
  });

  const unlocks = useMemo(
    () => computeSeasonUnlocks(user?.stage, topicsSnapshot),
    [user?.stage, topicsSnapshot]
  );

  // Default season follows student's level unless they chose another unlocked season
  const defaultSeasonId = getSeasonIdForStage(user?.stage);

  const activeSeasonId = useMemo(() => {
    if (manualSeason && unlocks[manualSeason]?.unlocked) {
      return manualSeason;
    }
    if (unlocks[defaultSeasonId]?.unlocked) {
      return defaultSeasonId;
    }
    return 'spring';
  }, [manualSeason, unlocks, defaultSeasonId]);

  const season = SEASONS[activeSeasonId] || SEASONS.spring;

  useEffect(() => {
    applySeasonCssVars(activeSeasonId);
  }, [activeSeasonId]);

  const selectSeason = (seasonId) => {
    if (!SEASONS[seasonId]) return false;
    if (!unlocks[seasonId]?.unlocked) return false;
    setManualSeason(seasonId);
    try {
      localStorage.setItem(STORAGE_KEY, seasonId);
    } catch {
      // ignore storage errors
    }
    return true;
  };

  const value = useMemo(
    () => ({
      season,
      seasonId: activeSeasonId,
      unlocks,
      selectSeason,
      setTopicsSnapshot,
    }),
    [season, activeSeasonId, unlocks]
  );

  return <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>;
}

export function useSeason() {
  const ctx = useContext(SeasonContext);
  if (!ctx) {
    throw new Error('useSeason must be used inside SeasonProvider');
  }
  return ctx;
}
