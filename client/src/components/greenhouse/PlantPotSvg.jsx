/**
 * Flat inline SVG terracotta pots & plant stages themed via season CSS variables.
 * Zero emoji, zero gradients, zero stock images.
 * States:
 *  - empty:    not started
 *  - sprout:   lesson read
 *  - bud:      questions in progress
 *  - flower:   topic covered
 *  - drooping: revision overdue
 */
export const PLANT_STATE_LABELS = {
  empty: 'Not started',
  sprout: 'Lesson read',
  bud: 'In progress',
  flower: 'Covered',
  drooping: 'Revision overdue',
};

export function derivePlantState(topic) {
  const m = topic?.mastery;
  if (!m) return 'empty';
  if (m.covered) return 'flower';

  if ((m.lessonDone || m.solvedCount > 0) && !m.revisionDone && topic.revisionOverdue) {
    return 'drooping';
  }

  if (m.solvedCount > 0) return 'bud';
  if (m.lessonDone) return 'sprout';
  return 'empty';
}

export default function PlantPotSvg({
  state = 'empty',
  animateChange = false,
  className = 'w-20 h-20',
}) {
  const animClass = animateChange ? 'animate-bloom-in motion-reduce:animate-none' : '';

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Plant layer above the soil */}
      <g className={animClass} style={{ transformOrigin: '48px 56px' }}>
        {state === 'sprout' && (
          <>
            <path d="M48 56V41" stroke="var(--season-stem)" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M48 45C42 45 36 40 37 33C43 33 48 38 48 45Z"
              fill="var(--season-leaf)"
            />
            <path
              d="M48 43C54 43 60 38 59 31C53 31 48 36 48 43Z"
              fill="var(--season-leaf-light)"
            />
          </>
        )}

        {state === 'bud' && (
          <>
            <path d="M48 56V29" stroke="var(--season-stem)" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M48 46C40 46 33 40 34 32C42 32 48 38 48 46Z"
              fill="var(--season-leaf)"
            />
            <path
              d="M48 43C56 43 63 37 62 29C54 29 48 35 48 43Z"
              fill="var(--season-leaf-light)"
            />
            {/* Closed bud */}
            <path
              d="M48 16C42 21 41 28 48 31C55 28 54 21 48 16Z"
              fill="var(--season-flower)"
            />
            <path
              d="M48 31C44 31 42 28 42 25C45 26 47 28 48 31Z"
              fill="var(--season-stem)"
            />
            <path
              d="M48 31C52 31 54 28 54 25C51 26 49 28 48 31Z"
              fill="var(--season-stem)"
            />
          </>
        )}

        {state === 'flower' && (
          <>
            <path d="M48 56V30" stroke="var(--season-stem)" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M48 48C40 48 33 42 34 34C42 34 48 40 48 48Z"
              fill="var(--season-leaf)"
            />
            <path
              d="M48 45C56 45 63 39 62 31C54 31 48 37 48 45Z"
              fill="var(--season-leaf-light)"
            />
            {/* Flat seasonal flower petals */}
            <circle cx="48" cy="15" r="7" fill="var(--season-flower)" />
            <circle cx="58" cy="22" r="7" fill="var(--season-flower)" />
            <circle cx="54" cy="33" r="7" fill="var(--season-flower)" />
            <circle cx="42" cy="33" r="7" fill="var(--season-flower)" />
            <circle cx="38" cy="22" r="7" fill="var(--season-flower)" />
            <circle cx="48" cy="24" r="7" fill="var(--season-flower-center)" />
          </>
        )}

        {state === 'drooping' && (
          <>
            <path
              d="M48 56C48 45 50 37 59 38C64 39 65 44 63 48"
              stroke="var(--season-muted)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M49 46C42 46 37 50 36 55C42 54 47 51 49 46Z"
              fill="var(--season-muted)"
              opacity="0.72"
            />
            <path
              d="M63 47C59 49 58 54 62 56C66 54 67 49 63 47Z"
              fill="var(--season-leaf)"
              opacity="0.6"
            />
          </>
        )}
      </g>

      {/* Soil oval */}
      <ellipse cx="48" cy="57" rx="22" ry="5" fill="var(--season-ink)" opacity="0.78" />

      {/* Terracotta pot rim */}
      <rect x="22" y="54" width="52" height="9" rx="3" fill="var(--season-pot-rim)" />

      {/* Terracotta pot body */}
      <path d="M27 63H69L63 87H33L27 63Z" fill="var(--season-pot)" />
      <rect x="33" y="84" width="30" height="3" rx="1.5" fill="var(--season-pot-base)" />
    </svg>
  );
}
