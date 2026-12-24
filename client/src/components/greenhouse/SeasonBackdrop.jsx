import { useEffect, useState } from 'react';
import { RAIN_EVENT_NAME } from '../../utils/rainEvent.js';
import { useSeason } from '../../context/SeasonContext.jsx';
import PlantPotSvg from './PlantPotSvg.jsx';

// Spring: soft falling cherry blossoms + slender petals
const SPRING_BLOSSOMS = [
  { left: '4%', duration: '12s', delay: '-1s', size: 'w-7 h-7', kind: 'blossom' },
  { left: '14%', duration: '14s', delay: '-6s', size: 'w-4 h-4', kind: 'petal' },
  { left: '25%', duration: '13s', delay: '-9s', size: 'w-6 h-6', kind: 'blossom' },
  { left: '38%', duration: '15s', delay: '-3s', size: 'w-4 h-4', kind: 'petal' },
  { left: '54%', duration: '12.5s', delay: '-7s', size: 'w-7 h-7', kind: 'blossom' },
  { left: '67%', duration: '14.5s', delay: '-2s', size: 'w-4 h-4', kind: 'petal' },
  { left: '79%', duration: '13.5s', delay: '-10s', size: 'w-6 h-6', kind: 'blossom' },
  { left: '91%', duration: '11.5s', delay: '-4s', size: 'w-5 h-5', kind: 'blossom' },
];

// Autumn: calm falling natural leaves
const LEAVES = [
  { left: '5%', duration: '12s', delay: '-2s', size: 'w-6 h-6' },
  { left: '18%', duration: '15s', delay: '-7s', size: 'w-7 h-7' },
  { left: '33%', duration: '13s', delay: '-4s', size: 'w-5 h-5' },
  { left: '51%', duration: '16s', delay: '-10s', size: 'w-7 h-7' },
  { left: '69%', duration: '12.5s', delay: '-1s', size: 'w-5 h-5' },
  { left: '84%', duration: '14s', delay: '-6s', size: 'w-6 h-6' },
  { left: '94%', duration: '13.5s', delay: '-8s', size: 'w-5 h-5' },
];

const LIGHT_RAIN = Array.from({ length: 14 }, (_, i) => ({
  left: `${4 + (i * 7.1) % 94}%`,
  delay: `${(i % 6) * 0.16}s`,
  duration: `${0.95 + (i % 3) * 0.14}s`,
}));

const BURST_RAIN = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 4.5) % 98}%`,
  delay: `${(i % 5) * 0.08}s`,
  duration: `${0.6 + (i % 3) * 0.1}s`,
}));

function SpringBlossomSvg({ className, style }) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={style} fill="none">
      {/* Five soft rounded cherry-blossom petals */}
      <circle cx="16" cy="8.5" r="5.6" fill="var(--season-flower)" opacity="0.88" />
      <circle cx="23.2" cy="13.8" r="5.6" fill="var(--season-flower)" opacity="0.82" />
      <circle cx="20.4" cy="22.4" r="5.6" fill="var(--season-flower)" opacity="0.88" />
      <circle cx="11.6" cy="22.4" r="5.6" fill="var(--season-flower)" opacity="0.82" />
      <circle cx="8.8" cy="13.8" r="5.6" fill="var(--season-flower)" opacity="0.88" />
      {/* Delicate light inner glow & warm golden center */}
      <circle cx="16" cy="16" r="4.2" fill="var(--season-surface)" opacity="0.85" />
      <circle cx="16" cy="16" r="2.6" fill="var(--season-flower-center)" />
    </svg>
  );
}

function SpringButterflySvg({ className, style }) {
  return (
    <svg viewBox="0 0 36 28" className={className} style={style} fill="none">
      <path
        d="M17 14C12 6 3 5 3 12C3 17 10 18 17 15Z"
        fill="var(--season-flower)"
        opacity="0.82"
      />
      <path
        d="M19 14C24 6 33 5 33 12C33 17 26 18 19 15Z"
        fill="var(--season-flower)"
        opacity="0.82"
      />
      <path
        d="M17 16C11 17 8 22 12 24C15 25 17 21 17.5 16Z"
        fill="var(--season-flower-center)"
        opacity="0.72"
      />
      <path
        d="M19 16C25 17 28 22 24 24C21 25 19 21 18.5 16Z"
        fill="var(--season-flower-center)"
        opacity="0.72"
      />
      <rect x="17" y="10" width="2" height="11" rx="1" fill="var(--season-heading)" />
    </svg>
  );
}

export default function SeasonBackdrop({ enabled = true }) {
  const { season } = useSeason();
  const [rainActive, setRainActive] = useState(false);
  const [bloomNotice, setBloomNotice] = useState(null);

  useEffect(() => {
    let timer = null;
    const onRainBloom = (event) => {
      const detail = event.detail || {};
      setRainActive(true);
      setBloomNotice(detail.title || 'your plant');
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setRainActive(false);
        setBloomNotice(null);
      }, 3600);
    };

    window.addEventListener(RAIN_EVENT_NAME, onRainBloom);
    return () => {
      window.removeEventListener(RAIN_EVENT_NAME, onRainBloom);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const mode = season.decoration; // 'petals' | 'rain' | 'leaves'

  return (
    <>
      {/* Ambient seasonal layer: strictly behind content (z-0), off under reduced motion */}
      {enabled && (
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden motion-reduce:hidden"
          aria-hidden="true"
        >
          {/* Soft puffy seasonal clouds along top edges */}
          {(mode === 'petals' || mode === 'rain') && (
            <>
              <svg
                viewBox="0 0 260 90"
                className="w-64 h-20 absolute top-10 -left-10 animate-cloud-drift"
                style={{
                  color: mode === 'rain' ? 'var(--season-heading)' : 'var(--season-surface)',
                  opacity: mode === 'rain' ? 0.16 : 0.72,
                }}
                fill="currentColor"
              >
                <path d="M40 70h175a26 26 0 0 0 0-52 35 35 0 0 0-66-8A28 28 0 0 0 98 22a24 24 0 0 0-58 48Z" />
              </svg>
              <svg
                viewBox="0 0 260 90"
                className="w-72 h-24 absolute top-12 -right-12 animate-cloud-drift"
                style={{
                  animationDelay: '-7s',
                  color: mode === 'rain' ? 'var(--season-heading)' : 'var(--season-surface)',
                  opacity: mode === 'rain' ? 0.14 : 0.65,
                }}
                fill="currentColor"
              >
                <path d="M40 70h175a26 26 0 0 0 0-52 35 35 0 0 0-66-8A28 28 0 0 0 98 22a24 24 0 0 0-58 48Z" />
              </svg>
            </>
          )}

          {/* Spring: cherry blossoms, falling petals & gentle butterflies */}
          {mode === 'petals' && (
            <>
              {SPRING_BLOSSOMS.map((item, i) =>
                item.kind === 'blossom' ? (
                  <SpringBlossomSvg
                    key={`blossom-${i}`}
                    className={`absolute -top-10 opacity-0 ${item.size} dsa-drift`}
                    style={{
                      left: item.left,
                      animationDuration: item.duration,
                      animationDelay: item.delay,
                    }}
                  />
                ) : (
                  <svg
                    key={`petal-${i}`}
                    viewBox="0 0 20 20"
                    className={`absolute -top-8 opacity-0 ${item.size} dsa-drift`}
                    style={{
                      left: item.left,
                      animationDuration: item.duration,
                      animationDelay: item.delay,
                    }}
                    fill="none"
                  >
                    <path
                      d="M10 2C14.2 5.2 16 9.8 12.6 15.2C11.4 17 8.6 17 7.4 15.2C4 9.8 5.8 5.2 10 2Z"
                      fill="var(--season-flower)"
                      opacity="0.8"
                    />
                  </svg>
                )
              )}

              {/* Subtle floating corner butterflies */}
              <SpringButterflySvg
                className="w-8 h-6 absolute top-32 left-6 animate-cloud-drift opacity-75"
                style={{ animationDuration: '9s' }}
              />
              <SpringButterflySvg
                className="w-7 h-5 absolute bottom-32 right-10 animate-cloud-drift opacity-70"
                style={{ animationDuration: '11s', animationDelay: '-4s' }}
              />
            </>
          )}

          {/* Autumn: big natural leaves */}
          {mode === 'leaves' &&
            LEAVES.map((leaf, i) => (
              <svg
                key={`leaf-${i}`}
                viewBox="0 0 24 24"
                className={`absolute -top-8 opacity-0 ${leaf.size} dsa-drift`}
                style={{
                  left: leaf.left,
                  animationDuration: leaf.duration,
                  animationDelay: leaf.delay,
                }}
                fill="none"
              >
                <path
                  d="M19 4C13 3.8 7.5 6 5.4 11C4.2 14 4.8 17 6.2 18.6C8 19.8 11 19.6 14 18C18.5 15.6 20.2 9.6 19 4Z"
                  fill="var(--season-leaf)"
                  opacity="0.84"
                />
                <path
                  d="M17.5 5.8C13.2 10 9.5 14 4.8 19.4"
                  stroke="var(--season-heading)"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            ))}

          {/* Monsoon: gentle light rain */}
          {mode === 'rain' &&
            LIGHT_RAIN.map((drop, i) => (
              <span
                key={`light-rain-${i}`}
                className="absolute -top-8 opacity-0 w-[1.5px] h-7 rounded-full animate-rain-fall"
                style={{
                  left: drop.left,
                  animationDelay: drop.delay,
                  animationDuration: drop.duration,
                  backgroundColor: 'var(--season-heading)',
                }}
              />
            ))}

          {/* Reactive rain burst after solving a question */}
          {rainActive &&
            BURST_RAIN.map((drop, i) => (
              <span
                key={`burst-rain-${i}`}
                className="absolute -top-8 opacity-0 w-[2px] h-8 rounded-full animate-rain-fall"
                style={{
                  left: drop.left,
                  animationDelay: drop.delay,
                  animationDuration: drop.duration,
                  backgroundColor: 'var(--season-heading)',
                }}
              />
            ))}
        </div>
      )}

      {/* Bloom toast when rain arrives after solving a question */}
      {bloomNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-4 z-50 flex items-center gap-3 rounded-2xl border-2 shadow-lg px-4 py-3 animate-pop-in motion-reduce:animate-none max-w-xs"
          style={{
            backgroundColor: 'var(--season-surface)',
            borderColor: 'var(--season-heading)',
          }}
        >
          <PlantPotSvg state="flower" animateChange className="w-12 h-12 shrink-0" />
          <div className="text-left leading-snug">
            <div
              className="text-[11px] font-extrabold uppercase tracking-wider"
              style={{ color: 'var(--season-heading)' }}
            >
              Rain arrived
            </div>
            <div className="text-xs font-extrabold" style={{ color: 'var(--season-ink)' }}>
              {bloomNotice} grew and bloomed!
            </div>
          </div>
        </div>
      )}
    </>
  );
}
