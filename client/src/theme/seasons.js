/**
 * Single source of truth for DSA Quest seasons, palettes, stage mapping,
 * and unlock rules.
 *
 * Existing backend topic stages (Beginner, Explorer, Builder, Challenger)
 * are preserved untouched and mapped to the 3 seasons here:
 *  - Spring   (Beginner)     -> Beginner
 *  - Monsoon  (Intermediate) -> Explorer, Builder
 *  - Autumn   (Advanced)     -> Challenger
 */

export const SEASON_ORDER = ['spring', 'monsoon', 'autumn'];

export const SEASONS = {
  spring: {
    id: 'spring',
    name: 'Spring',
    levelLabel: 'Beginner',
    gardenTitle: 'Spring Garden',
    shortLabel: 'Beginner garden',
    stages: ['Beginner'],
    decoration: 'petals',
    toggleLabel: 'spring petals',
    palette: {
      bg: '#FCE8EE',
      surface: '#FFF9FB',
      surfaceSoft: '#F9DCE5',
      border: '#E9C5D2',
      heading: '#8E2F52',
      ink: '#351824',
      muted: '#6D4353',
      accent: '#E27A9B',
      accentSoft: '#FBE3EC',
      heroSky: '#FFD9E6',
      heroHillBack: '#D87D9C',
      heroHillFront: '#8E2F52',
      heroSun: '#FBBF24',
      path: '#F5CAD7',
      pathDone: '#C95A7E',
      waterCard: '#7A304E',
      waterCardHover: '#662640',
      feedCard: '#B84A42',
      feedCardHover: '#9E3D36',
      plantCard: '#8A5A14',
      plantCardHover: '#744B10',
      flower: '#E27A9B',
      flowerCenter: '#F6C453',
      leaf: '#5AA66F',
      leafLight: '#7CC08E',
      stem: '#3A7B50',
      pot: '#B5533C',
      potRim: '#99432F',
      potBase: '#843827',
    },
  },
  monsoon: {
    id: 'monsoon',
    name: 'Monsoon',
    levelLabel: 'Intermediate',
    gardenTitle: 'Monsoon Garden',
    shortLabel: 'Intermediate garden',
    stages: ['Explorer', 'Builder'],
    decoration: 'rain',
    toggleLabel: 'monsoon rain',
    palette: {
      bg: '#E3F0F4',
      surface: '#F7FCFD',
      surfaceSoft: '#D1E6ED',
      border: '#B5D2DC',
      heading: '#155A6E',
      ink: '#102C36',
      muted: '#3D6270',
      accent: '#3E9C6B',
      accentSoft: '#D7EFE3',
      heroSky: '#CDE5EE',
      heroHillBack: '#55A194',
      heroHillFront: '#155A6E',
      heroSun: '#68B4C9',
      path: '#BDDCE6',
      pathDone: '#3E9C6B',
      waterCard: '#155A6E',
      waterCardHover: '#104959',
      feedCard: '#2B7A62',
      feedCardHover: '#22634F',
      plantCard: '#4A6E35',
      plantCardHover: '#3B5929',
      flower: '#5FB8A6',
      flowerCenter: '#F2C96B',
      leaf: '#3E9C6B',
      leafLight: '#63BA8B',
      stem: '#246B48',
      pot: '#A65D42',
      potRim: '#8C4B33',
      potBase: '#743D29',
    },
  },
  autumn: {
    id: 'autumn',
    name: 'Autumn',
    levelLabel: 'Advanced',
    gardenTitle: 'Autumn Garden',
    shortLabel: 'Advanced garden',
    stages: ['Challenger'],
    decoration: 'leaves',
    toggleLabel: 'autumn leaves',
    palette: {
      bg: '#F8EBD8',
      surface: '#FFFBF5',
      surfaceSoft: '#F1DEC4',
      border: '#DFC6A4',
      heading: '#8A3F14',
      ink: '#2A1A10',
      muted: '#664834',
      accent: '#D9822B',
      accentSoft: '#F8E4CC',
      heroSky: '#FFD2B0',
      heroHillBack: '#C96F76',
      heroHillFront: '#6E3A54',
      heroSun: '#FBBF24',
      path: '#F3D2B2',
      pathDone: '#D9822B',
      waterCard: '#763A56',
      waterCardHover: '#612E46',
      feedCard: '#A34832',
      feedCardHover: '#8A3B28',
      plantCard: '#8A5200',
      plantCardHover: '#704200',
      flower: '#D9822B',
      flowerCenter: '#F5C453',
      leaf: '#D9822B',
      leafLight: '#E8A254',
      stem: '#7A5428',
      pot: '#A84E32',
      potRim: '#8F3F26',
      potBase: '#78331D',
    },
  },
};

export function getSeasonIdForStage(stage) {
  if (stage === 'Explorer' || stage === 'Builder') return 'monsoon';
  if (stage === 'Challenger') return 'autumn';
  return 'spring';
}

export function getSeasonProgress(seasonId, topics = []) {
  const cfg = SEASONS[seasonId] || SEASONS.spring;
  const seasonTopics = topics.filter((t) => cfg.stages.includes(t.stage));
  const total = seasonTopics.length;
  const covered = seasonTopics.filter((t) => t.mastery?.covered).length;
  const remaining = Math.max(0, total - covered);
  const allComplete = total > 0 && remaining === 0;
  return {
    seasonTopics,
    total,
    covered,
    remaining,
    allComplete,
  };
}

/**
 * Compute unlock state for all 3 seasons.
 *  - Spring is always unlocked.
 *  - Monsoon unlocks when all Spring (Beginner) topics are covered OR
 *    the student's placed stage is already Intermediate/Advanced.
 *  - Autumn unlocks when all Monsoon (Explorer + Builder) topics are covered OR
 *    the student's placed stage is already Advanced.
 */
export function computeSeasonUnlocks(userStage, topics = []) {
  const springProg = getSeasonProgress('spring', topics);
  const monsoonProg = getSeasonProgress('monsoon', topics);
  const autumnProg = getSeasonProgress('autumn', topics);

  const stageRank = {
    unplaced: 0,
    Beginner: 0,
    Explorer: 1,
    Builder: 1,
    Challenger: 2,
  };
  const rank = stageRank[userStage] ?? 0;

  const monsoonUnlocked = springProg.allComplete || rank >= 1;
  const autumnUnlocked = (monsoonUnlocked && monsoonProg.allComplete) || rank >= 2;

  return {
    spring: {
      unlocked: true,
      progress: springProg,
      requirementText: '',
    },
    monsoon: {
      unlocked: monsoonUnlocked,
      progress: monsoonProg,
      requirementText:
        springProg.total > 0
          ? `Complete ${springProg.remaining} more Spring topic${springProg.remaining === 1 ? '' : 's'} (${springProg.covered}/${springProg.total} done)`
          : 'Complete all Spring topics to unlock',
    },
    autumn: {
      unlocked: autumnUnlocked,
      progress: autumnProg,
      requirementText: !monsoonUnlocked
        ? 'Unlock Monsoon first to reach Autumn'
        : monsoonProg.total > 0
          ? `Complete ${monsoonProg.remaining} more Monsoon topic${monsoonProg.remaining === 1 ? '' : 's'} (${monsoonProg.covered}/${monsoonProg.total} done)`
          : 'Complete all Monsoon topics to unlock',
    },
  };
}

export function applySeasonCssVars(seasonId) {
  const cfg = SEASONS[seasonId] || SEASONS.spring;
  const root = document.documentElement;
  root.setAttribute('data-season', cfg.id);
  const p = cfg.palette;
  const map = {
    '--season-bg': p.bg,
    '--season-surface': p.surface,
    '--season-surface-soft': p.surfaceSoft,
    '--season-border': p.border,
    '--season-heading': p.heading,
    '--season-ink': p.ink,
    '--season-muted': p.muted,
    '--season-accent': p.accent,
    '--season-accent-soft': p.accentSoft,
    '--season-hero-sky': p.heroSky,
    '--season-hero-hill-back': p.heroHillBack,
    '--season-hero-hill-front': p.heroHillFront,
    '--season-hero-sun': p.heroSun,
    '--season-path': p.path,
    '--season-path-done': p.pathDone,
    '--season-water-card': p.waterCard,
    '--season-water-card-hover': p.waterCardHover,
    '--season-feed-card': p.feedCard,
    '--season-feed-card-hover': p.feedCardHover,
    '--season-plant-card': p.plantCard,
    '--season-plant-card-hover': p.plantCardHover,
    '--season-flower': p.flower,
    '--season-flower-center': p.flowerCenter,
    '--season-leaf': p.leaf,
    '--season-leaf-light': p.leafLight,
    '--season-stem': p.stem,
    '--season-pot': p.pot,
    '--season-pot-rim': p.potRim,
    '--season-pot-base': p.potBase,
  };
  for (const [k, v] of Object.entries(map)) {
    root.style.setProperty(k, v);
  }
}
