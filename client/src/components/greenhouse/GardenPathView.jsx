import { Lock } from 'lucide-react';
import PlantPotSvg, {
  PLANT_STATE_LABELS,
  derivePlantState,
} from './PlantPotSvg.jsx';

/**
 * Displays a list of topics as terracotta pots arranged along a smooth
 * winding garden path — inspired by a warm storybook map.
 * Responsive: serpentine rows on md+/sm+, clean 2-column grid on narrow phones.
 */
export default function GardenPathView({
  topics = [],
  changedSlugs = {},
  onOpenTopic,
  onOpenFlashcards,
}) {
  if (!topics.length) return null;

  // Group into serpentine rows of 4 for the smooth winding S-curve on desktop/tablet
  const cols = 4;
  const rows = [];
  for (let i = 0; i < topics.length; i += cols) {
    const slice = topics.slice(i, i + cols);
    const isReversed = rows.length % 2 === 1;
    rows.push({ items: isReversed ? [...slice].reverse() : slice, reversed: isReversed, index: rows.length });
  }

  return (
    <div
      className="relative rounded-3xl border p-5 sm:p-7 overflow-hidden"
      style={{
        backgroundColor: 'var(--season-surface)',
        borderColor: 'var(--season-border)',
        boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Desktop / Tablet serpentine winding path */}
      <div className="hidden sm:block space-y-8">
        {rows.map((row) => (
          <div key={row.index} className="relative">
            {/* Soft curved garden path ribbon behind the pots */}
            <svg
              viewBox="0 0 800 84"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-4 top-8 w-[calc(100%-2rem)] h-20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={
                  row.reversed
                    ? 'M720 42 C 580 76, 440 12, 300 48 C 190 74, 120 56, 80 42'
                    : 'M80 42 C 220 8, 360 72, 500 36 C 610 10, 680 28, 720 42'
                }
                stroke="var(--season-path)"
                strokeWidth="22"
                strokeLinecap="round"
              />
            </svg>

            {/* Connector curve linking down to the next row */}
            {row.index < rows.length - 1 && (
              <svg
                viewBox="0 0 120 110"
                className={`pointer-events-none absolute -bottom-16 w-28 h-28 ${
                  row.reversed ? 'left-0' : 'right-0'
                }`}
                fill="none"
                aria-hidden="true"
              >
                <path
                  d={
                    row.reversed
                      ? 'M62 8 C 8 24, 8 86, 62 102'
                      : 'M58 8 C 112 24, 112 86, 58 102'
                  }
                  stroke="var(--season-path)"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              </svg>
            )}

            <ul
              className={`relative z-10 grid grid-cols-4 gap-3 items-start ${
                row.reversed ? 'justify-items-center' : 'justify-items-center'
              }`}
            >
              {row.items.map((topic, idx) => {
                const available = topic.status === 'available';
                const plantState = available ? derivePlantState(topic) : 'empty';
                const stateLabel = available ? PLANT_STATE_LABELS[plantState] : 'Coming soon';
                // Subtle organic vertical stagger to hug the curved path
                const offsetClass =
                  idx === 1 ? 'mt-4' : idx === 2 ? '-mt-1' : idx === 3 ? 'mt-3' : 'mt-0';

                return (
                  <li
                    key={topic.slug}
                    className={`flex flex-col items-center text-center w-full max-w-[140px] ${offsetClass}`}
                  >
                    <PotNode
                      topic={topic}
                      available={available}
                      plantState={plantState}
                      stateLabel={stateLabel}
                      animateChange={Boolean(changedSlugs[topic.slug])}
                      onOpenTopic={onOpenTopic}
                      onOpenFlashcards={onOpenFlashcards}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Mobile clean 2-column path */}
      <div className="sm:hidden">
        <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
          {topics.map((topic) => {
            const available = topic.status === 'available';
            const plantState = available ? derivePlantState(topic) : 'empty';
            const stateLabel = available ? PLANT_STATE_LABELS[plantState] : 'Coming soon';
            return (
              <li
                key={topic.slug}
                className="flex flex-col items-center text-center rounded-2xl p-2"
                style={{ backgroundColor: 'var(--season-bg)' }}
              >
                <PotNode
                  topic={topic}
                  available={available}
                  plantState={plantState}
                  stateLabel={stateLabel}
                  animateChange={Boolean(changedSlugs[topic.slug])}
                  onOpenTopic={onOpenTopic}
                  onOpenFlashcards={onOpenFlashcards}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function PotNode({
  topic,
  available,
  plantState,
  stateLabel,
  animateChange,
  onOpenTopic,
  onOpenFlashcards,
}) {
  if (!available) {
    return (
      <div className="w-full flex flex-col items-center opacity-55">
        <div className="relative">
          <PlantPotSvg state="empty" className="w-20 h-20" />
          <Lock
            className="w-3.5 h-3.5 absolute top-6 left-1/2 -translate-x-1/2"
            style={{ color: 'var(--season-muted)' }}
          />
        </div>
        <span className="mt-0.5 text-xs font-extrabold leading-tight" style={{ color: 'var(--season-ink)' }}>
          {topic.title}
        </span>
        <span className="text-[11px] font-semibold" style={{ color: 'var(--season-muted)' }}>
          {stateLabel}
        </span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenTopic(topic.slug)}
        className="group w-full flex flex-col items-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2"
        aria-label={`${topic.title}: ${stateLabel}`}
      >
        <PlantPotSvg
          state={plantState}
          animateChange={animateChange}
          className="w-20 h-20 transition-transform duration-200 motion-reduce:transition-none group-hover:-translate-y-1"
        />
        <span
          className="mt-0.5 text-xs font-extrabold leading-tight"
          style={{ color: 'var(--season-ink)' }}
        >
          {topic.title}
        </span>
        <span
          className="mt-0.5 text-[11px] font-bold"
          style={{
            color: plantState === 'flower' ? 'var(--season-heading)' : 'var(--season-muted)',
          }}
        >
          {stateLabel}
        </span>
      </button>
      <button
        type="button"
        onClick={() => onOpenFlashcards(topic.slug)}
        className="mt-1 text-[10px] font-extrabold uppercase tracking-wider hover:underline"
        style={{ color: 'var(--season-heading)' }}
      >
        Seed cards
      </button>
    </>
  );
}
