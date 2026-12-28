import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  driftX: string;
  rotate: string;
  tint: string;
}

const PETALS: readonly PetalConfig[] = [
  { id: 1, left: '22%', size: 8, delay: '0s', duration: '11s', driftX: '34px', rotate: '140deg', tint: '#FFF8EC' },
  { id: 2, left: '34%', size: 6, delay: '2.4s', duration: '13s', driftX: '-24px', rotate: '-120deg', tint: '#F5DFC4' },
  { id: 3, left: '48%', size: 7, delay: '5.1s', duration: '12s', driftX: '28px', rotate: '180deg', tint: '#FFFDF8' },
  { id: 4, left: '62%', size: 9, delay: '1.2s', duration: '14s', driftX: '-36px', rotate: '110deg', tint: '#F3D8BA' },
  { id: 5, left: '74%', size: 6, delay: '3.9s', duration: '11.5s', driftX: '-22px', rotate: '-150deg', tint: '#FFF9EE' },
  { id: 6, left: '29%', size: 5, delay: '7.2s', duration: '12.5s', driftX: '20px', rotate: '90deg', tint: '#F7E7D2' },
  { id: 7, left: '67%', size: 7, delay: '6.3s', duration: '13.5s', driftX: '-18px', rotate: '-100deg', tint: '#FFFDF6' },
];

const MOTES: readonly { id: number; left: string; top: string; delay: string; duration: string; size: number }[] = [
  { id: 1, left: '26%', top: '28%', delay: '0s', duration: '5.5s', size: 3 },
  { id: 2, left: '42%', top: '22%', delay: '1.6s', duration: '6.4s', size: 2.5 },
  { id: 3, left: '58%', top: '34%', delay: '2.8s', duration: '5.8s', size: 3.5 },
  { id: 4, left: '68%', top: '26%', delay: '0.9s', duration: '6.8s', size: 2.5 },
  { id: 5, left: '36%', top: '46%', delay: '3.4s', duration: '5.2s', size: 3 },
  { id: 6, left: '52%', top: '52%', delay: '2.1s', duration: '6.2s', size: 2 },
];

/**
 * Ambient romantic animations layered gracefully over the arched swan scene:
 * - Soft diagonal sunbeams breathing across the sky
 * - Gently drifting ivory/champagne rose petals
 * - Floating warm golden sunlight motes
 * - Subtle distant gliding bird silhouettes
 * - Soft concentric water ripples near the swans
 */
export function AmbientMotionLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Diagonal warm sunlight rays streaming from upper-left arch */}
      <div className="sunbeam-ray absolute -top-24 left-[8%] h-[110%] w-[26%] origin-top -rotate-[28deg] bg-gradient-to-b from-[#FFFDF7]/50 via-[#FCEFD6]/22 to-transparent blur-xl" />
      <div
        className="sunbeam-ray absolute -top-20 left-[26%] h-[105%] w-[18%] origin-top -rotate-[28deg] bg-gradient-to-b from-[#FFFDF7]/42 via-[#FCEFD6]/16 to-transparent blur-2xl"
        style={{ animationDelay: '2.2s' }}
      />

      {/* Tiny distant birds gliding gently through the sunlit sky */}
      <svg
        viewBox="0 0 28 12"
        className="bird-glide absolute top-[21%] left-[18%] h-3 w-6 text-[#6D5E47]/55"
        fill="none"
      >
        <path
          d="M1 7 C5 2, 10 2, 14 7 C18 2, 23 2, 27 7"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 28 12"
        className="bird-glide absolute top-[25%] left-[12%] h-2.5 w-4 text-[#6D5E47]/40"
        style={{ animationDelay: '6.5s', animationDuration: '24s' }}
        fill="none"
      >
        <path
          d="M1 7 C5 2, 10 2, 14 7 C18 2, 23 2, 27 7"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Warm golden sunlit dust motes */}
      {MOTES.map((m) => (
        <span
          key={m.id}
          className="mote-twinkle absolute rounded-full bg-[#FFFDF4]"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            boxShadow: '0 0 8px rgba(255, 245, 214, 0.9)',
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}

      {/* Falling ivory & champagne rose petals */}
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute -top-6 rounded-[65%_35%_70%_30%/60%_40%_60%_40%] opacity-0 shadow-[0_1px_3px_rgba(92,70,40,0.12)]"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 0.72}px`,
              backgroundColor: p.tint,
              '--drift-x': p.driftX,
              '--petal-rot': p.rotate,
              animationDelay: p.delay,
              animationDuration: p.duration,
            } as CSSProperties
          }
        />
      ))}

      {/* Soft shimmering water ripples gently pulsing across the swan pond */}
      <span
        className="water-ripple absolute bottom-[14.5%] left-[44%] h-4 w-24 -translate-x-1/2 rounded-[50%] border border-[#FFFDF7]/55"
      />
      <span
        className="water-ripple absolute bottom-[14.5%] left-[56%] h-4 w-24 -translate-x-1/2 rounded-[50%] border border-[#FFFDF7]/50"
        style={{ animationDelay: '2.1s' }}
      />
      <span
        className="water-shimmer absolute right-[20%] bottom-[6%] left-[20%] h-[12%] bg-gradient-to-t from-[#FFFDF7]/15 via-[#FFF9E8]/22 to-transparent blur-md"
      />
    </div>
  );
}
