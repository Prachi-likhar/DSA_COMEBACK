import { Flower2, CloudRain, Leaf, Lock } from 'lucide-react';
import { useSeason } from '../../context/SeasonContext.jsx';
import { SEASON_ORDER, SEASONS } from '../../theme/seasons.js';

const SEASON_ICONS = {
  spring: Flower2,
  monsoon: CloudRain,
  autumn: Leaf,
};

export default function SeasonSwitcher() {
  const { seasonId, unlocks, selectSeason } = useSeason();

  return (
    <section
      aria-label="Garden seasons"
      className="flex flex-col sm:flex-row sm:items-center gap-2"
    >
      <div className="flex flex-wrap items-center gap-2">
        {SEASON_ORDER.map((id) => {
          const cfg = SEASONS[id];
          const info = unlocks[id];
          const Icon = SEASON_ICONS[id];
          const isActive = seasonId === id;
          const isUnlocked = info?.unlocked;

          return (
            <button
              key={id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => selectSeason(id)}
              title={
                isUnlocked
                  ? `Switch to ${cfg.name} (${cfg.levelLabel})`
                  : info?.requirementText
              }
              aria-pressed={isActive}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold border transition-all disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: isActive
                  ? 'var(--season-heading)'
                  : isUnlocked
                    ? 'var(--season-surface)'
                    : 'var(--season-surface-soft)',
                color: isActive
                  ? '#FFFFFF'
                  : isUnlocked
                    ? 'var(--season-ink)'
                    : 'var(--season-muted)',
                borderColor: isActive ? 'var(--season-heading)' : 'var(--season-border)',
                opacity: isUnlocked ? 1 : 0.78,
              }}
            >
              {isUnlocked ? (
                <Icon className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Lock className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{cfg.name}</span>
              <span className="font-semibold opacity-80">· {cfg.levelLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Show what is needed for the next locked season */}
      {(() => {
        const nextLockedId = SEASON_ORDER.find((id) => !unlocks[id]?.unlocked);
        if (!nextLockedId) return null;
        return (
          <p
            className="text-[11px] font-bold sm:ml-auto"
            style={{ color: 'var(--season-muted)' }}
          >
            <Lock className="w-3 h-3 inline mr-1 -mt-0.5" />
            {SEASONS[nextLockedId].name}: {unlocks[nextLockedId].requirementText}
          </p>
        );
      })()}
    </section>
  );
}
