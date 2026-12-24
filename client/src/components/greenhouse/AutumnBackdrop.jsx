import { useEffect, useState } from 'react';
import { RAIN_EVENT_NAME } from '../../utils/rainEvent.js';
import PlantPotSvg from './PlantPotSvg.jsx';

const LEAVES = [
  { left: '2%', duration: '9s', delay: '0s', size: 'w-7 h-7', color: '#D96B27', vein: '#9E4212', kind: 0 },
  { left: '8%', duration: '12s', delay: '-5s', size: 'w-6 h-6', color: '#C44322', vein: '#8A2811', kind: 1 },
  { left: '14%', duration: '10s', delay: '-2s', size: 'w-7 h-7', color: '#D49B2A', vein: '#996D15', kind: 2 },
  { left: '21%', duration: '13s', delay: '-8s', size: 'w-6 h-6', color: '#B83D1F', vein: '#7C230D', kind: 0 },
  { left: '28%', duration: '11s', delay: '-4s', size: 'w-7 h-7', color: '#E07A33', vein: '#9E4B14', kind: 1 },
  { left: '35%', duration: '14s', delay: '-10s', size: 'w-6 h-6', color: '#C8922E', vein: '#8C6218', kind: 2 },
  { left: '42%', duration: '9.5s', delay: '-1s', size: 'w-7 h-7', color: '#C45B33', vein: '#843417', kind: 0 },
  { left: '49%', duration: '12.5s', delay: '-6s', size: 'w-6 h-6', color: '#D96B27', vein: '#9E4212', kind: 1 },
  { left: '56%', duration: '10.5s', delay: '-3s', size: 'w-7 h-7', color: '#D49B2A', vein: '#996D15', kind: 2 },
  { left: '63%', duration: '13.5s', delay: '-9s', size: 'w-6 h-6', color: '#A83B1F', vein: '#6E220F', kind: 0 },
  { left: '70%', duration: '11.5s', delay: '-2.5s', size: 'w-7 h-7', color: '#E07A33', vein: '#9E4B14', kind: 1 },
  { left: '76%', duration: '14.5s', delay: '-7.5s', size: 'w-6 h-6', color: '#C44322', vein: '#8A2811', kind: 2 },
  { left: '82%', duration: '10s', delay: '-4.5s', size: 'w-7 h-7', color: '#D96B27', vein: '#9E4212', kind: 0 },
  { left: '88%', duration: '13s', delay: '-1.5s', size: 'w-6 h-6', color: '#C8922E', vein: '#8C6218', kind: 1 },
  { left: '93%', duration: '11s', delay: '-6.5s', size: 'w-7 h-7', color: '#C45B33', vein: '#843417', kind: 2 },
  { left: '97%', duration: '12s', delay: '-10.5s', size: 'w-6 h-6', color: '#D49B2A', vein: '#996D15', kind: 0 },
];

function LeafShape({ kind, color, vein }) {
  if (kind === 1) {
    // Soft organic oak/autumn leaf with midrib & side veins
    return (
      <>
        <path
          d="M12 2.5C9.8 5.2 7.5 6.3 6.2 9.2C5.2 11.4 5.8 14.2 7.8 16.4C9.2 17.9 10.6 18.8 12 19.2C13.4 18.8 14.8 17.9 16.2 16.4C18.2 14.2 18.8 11.4 17.8 9.2C16.5 6.3 14.2 5.2 12 2.5Z"
          fill={color}
        />
        <path
          d="M12 5.2V21.5M12 10L9.2 8.2M12 12.8L15 10.6M12 15.6L9.4 13.8"
          stroke={vein}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </>
    );
  }
  if (kind === 2) {
    // Graceful slender birch/curved teardrop leaf
    return (
      <>
        <path
          d="M19.5 3.5C13.5 3.2 7.6 5.6 5.4 10.6C4 13.8 4.4 17 5.8 18.8C7.6 20 10.8 20.1 13.9 18.5C18.7 16 20.8 9.6 19.5 3.5Z"
          fill={color}
        />
        <path
          d="M18.3 5.1C13.6 9.8 9.3 14.2 4.1 20.2M11.6 11.7L9.3 8.9M11.6 11.7L14.5 14.2"
          stroke={vein}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </>
    );
  }
  // Curved natural maple leaf with soft organic lobes
  return (
    <>
      <path
        d="M12 2.2C12.8 5 13.5 6.2 15.6 5.6C15.1 7.6 15.8 8.3 18.4 7.7C17.4 9.6 17.8 10.4 20.2 10.8C17.9 12.3 17.1 13.5 18 15.4C15.7 14.9 14.3 15.2 12.7 17.2C12.5 18.8 12.6 20.2 12.8 21.8H11.2C11.4 20.2 11.5 18.8 11.3 17.2C9.7 15.2 8.3 14.9 6 15.4C6.9 13.5 6.1 12.3 3.8 10.8C6.2 10.4 6.6 9.6 5.6 7.7C8.2 8.3 8.9 7.6 8.4 5.6C10.5 6.2 11.2 5 12 2.2Z"
        fill={color}
      />
      <path
        d="M12 6.8V17.4M12 13.6L8.2 10.4M12 13.6L15.8 10.4"
        stroke={vein}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </>
  );
}

const RAINDROPS = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 3.4) % 100}%`,
  delay: `${(i % 7) * 0.1}s`,
  duration: `${0.52 + (i % 4) * 0.08}s`,
}));

export default function AutumnBackdrop({ stormEnabled = true }) {
  const [rainActive, setRainActive] = useState(false);
  const [bloomNotice, setBloomNotice] = useState(null);
  const [thunderBurst, setThunderBurst] = useState(false);
  const [boltLeft, setBoltLeft] = useState('78%');

  // Rain + bloom triggered whenever a student solves a question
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
      }, 4000);
    };

    window.addEventListener(RAIN_EVENT_NAME, onRainBloom);
    return () => {
      window.removeEventListener(RAIN_EVENT_NAME, onRainBloom);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Sudden random thunderstorm burst in between falling leaves
  useEffect(() => {
    if (!stormEnabled) {
      setThunderBurst(false);
      return;
    }

    let nextTimer = null;
    let endTimer = null;

    const triggerBurst = () => {
      const spots = ['12%', '28%', '64%', '78%', '86%'];
      setBoltLeft(spots[Math.floor(Math.random() * spots.length)]);
      setThunderBurst(true);
      endTimer = setTimeout(() => {
        setThunderBurst(false);
        // Schedule next sudden burst randomly between 12s and 18s
        const waitMs = 12000 + Math.floor(Math.random() * 6000);
        nextTimer = setTimeout(triggerBurst, waitMs);
      }, 1900);
    };

    // First gentle burst ~3.5s after opening so it's noticeable right away
    nextTimer = setTimeout(triggerBurst, 3500);

    return () => {
      if (nextTimer) clearTimeout(nextTimer);
      if (endTimer) clearTimeout(endTimer);
    };
  }, [stormEnabled]);

  const showRain = rainActive || thunderBurst;

  return (
    <>
      {/* Background sky layer: clouds & soft flash strictly BEHIND content (z-0) */}
      {stormEnabled && (
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 260 90"
            className="w-72 h-24 absolute top-11 -left-8 text-[#5E6F7D]/35 animate-cloud-drift"
            fill="currentColor"
          >
            <path d="M40 70h175a26 26 0 0 0 0-52 35 35 0 0 0-66-8A28 28 0 0 0 98 22a24 24 0 0 0-58 48Z" />
          </svg>
          <svg
            viewBox="0 0 260 90"
            className="w-80 h-28 absolute top-9 -right-10 text-[#4D5D6B]/30 animate-cloud-drift"
            style={{ animationDelay: '-7s' }}
            fill="currentColor"
          >
            <path d="M40 70h175a26 26 0 0 0 0-52 35 35 0 0 0-66-8A28 28 0 0 0 98 22a24 24 0 0 0-58 48Z" />
          </svg>
          {/* Sudden brief soft sky glow strictly behind content */}
          <div
            className={`absolute inset-0 bg-[#E6E0C8] transition-opacity duration-150 ${
              thunderBurst ? 'opacity-25' : 'opacity-0'
            }`}
          />
        </div>
      )}

      {/* Foreground non-interactive layer: continuous leaves, sudden bolt & passing rain */}
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden print:hidden"
        aria-hidden="true"
      >
        {stormEnabled && thunderBurst && (
          <svg
            viewBox="0 0 60 110"
            className="w-12 h-24 absolute top-16 opacity-95 drop-shadow-md"
            style={{ left: boltLeft }}
            fill="none"
          >
            <path
              d="M34 4L14 52h18L20 106l32-58H32L34 4Z"
              fill="#F5C542"
              stroke="#FFF3B0"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {stormEnabled &&
          LEAVES.map((leaf, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              className={`absolute -top-10 opacity-0 ${leaf.size} dsa-leaf-continuous`}
              style={{
                left: leaf.left,
                animationDuration: leaf.duration,
                animationDelay: leaf.delay,
              }}
              fill="none"
            >
              <LeafShape kind={leaf.kind} color={leaf.color} vein={leaf.vein} />
            </svg>
          ))}

        {showRain &&
          RAINDROPS.map((drop, i) => (
            <span
              key={i}
              className="absolute -top-10 opacity-0 w-[2.5px] h-8 rounded-full bg-[#3D6E94]/75 animate-rain-fall"
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
      </div>

      {/* Bloom toast when rain brings growth after solving a question */}
      {bloomNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 flex items-center gap-3 rounded-2xl bg-[#FFFDF9] border-2 border-[#C45B33] shadow-lg px-4 py-3 animate-pop-in max-w-xs"
        >
          <PlantPotSvg state="flower" animateChange className="w-12 h-12 shrink-0" />
          <div className="text-left leading-snug">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#2D5A3D]">
              Rain arrived
            </div>
            <div className="text-xs font-extrabold text-[#2A2118]">
              {bloomNotice} grew and bloomed!
            </div>
          </div>
        </div>
      )}
    </>
  );
}
