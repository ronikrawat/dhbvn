'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import {
  detectIndianAmbientContext,
  type AmbientContextState,
  type Season,
  type TimeOfDay,
} from '@/lib/ambient-context';
import { TimeBasedIllustration } from './TimeBasedIllustration';
import { SeasonalIllustration } from './SeasonalIllustration';

const IS_DEV = process.env.NODE_ENV === 'development';

const DEV_PRESETS: Array<{ label: string; time: TimeOfDay; season: Season }> = [
  { label: 'Morning + Winter', time: 'morning', season: 'winter' },
  { label: 'Afternoon + Summer', time: 'afternoon', season: 'summer' },
  { label: 'Evening + Monsoon', time: 'evening', season: 'monsoon' },
  { label: 'Night + Autumn', time: 'night', season: 'autumn' },
  { label: 'Morning + Spring', time: 'morning', season: 'spring' },
];

const FULL_PAGE_SNOW = [
  { left: '6%', dur: '13s', delay: '0s', drift: '26px', size: 10 },
  { left: '14%', dur: '17s', delay: '2.4s', drift: '-20px', size: 7 },
  { left: '23%', dur: '14.5s', delay: '5.1s', drift: '18px', size: 11 },
  { left: '33%', dur: '19s', delay: '1.2s', drift: '-24px', size: 8 },
  { left: '44%', dur: '15.5s', delay: '7.4s', drift: '22px', size: 9 },
  { left: '56%', dur: '16.5s', delay: '3.8s', drift: '-18px', size: 10 },
  { left: '67%', dur: '13.8s', delay: '6.2s', drift: '20px', size: 7 },
  { left: '76%', dur: '18s', delay: '0.7s', drift: '-22px', size: 11 },
  { left: '85%', dur: '14.2s', delay: '4.5s', drift: '16px', size: 8 },
  { left: '93%', dur: '16s', delay: '8.1s', drift: '-16px', size: 9 },
];

const FULL_PAGE_RAIN = [
  { left: '5%', dur: '2.4s', delay: '0s', h: 24 },
  { left: '13%', dur: '2.9s', delay: '0.7s', h: 30 },
  { left: '22%', dur: '2.2s', delay: '1.3s', h: 22 },
  { left: '31%', dur: '2.7s', delay: '0.4s', h: 28 },
  { left: '41%', dur: '3.1s', delay: '1.8s', h: 24 },
  { left: '52%', dur: '2.5s', delay: '0.9s', h: 26 },
  { left: '63%', dur: '2.8s', delay: '1.5s', h: 32 },
  { left: '73%', dur: '2.3s', delay: '0.2s', h: 22 },
  { left: '83%', dur: '3.0s', delay: '1.1s', h: 28 },
  { left: '92%', dur: '2.6s', delay: '1.6s', h: 25 },
];

const FULL_PAGE_LEAVES = [
  { left: '8%', dur: '12s', delay: '0s', sway: '30px' },
  { left: '20%', dur: '15s', delay: '3.1s', sway: '-26px' },
  { left: '37%', dur: '13.5s', delay: '6.2s', sway: '24px' },
  { left: '58%', dur: '16s', delay: '1.8s', sway: '-28px' },
  { left: '74%', dur: '14s', delay: '4.9s', sway: '22px' },
  { left: '89%', dur: '15.5s', delay: '7.5s', sway: '-24px' },
];

const FULL_PAGE_STARS = [
  { top: '8%', left: '18%', delay: '0s', r: 1.5 },
  { top: '12%', left: '38%', delay: '1.4s', r: 1.2 },
  { top: '7%', left: '62%', delay: '2.1s', r: 1.7 },
  { top: '15%', left: '82%', delay: '0.8s', r: 1.3 },
  { top: '28%', left: '10%', delay: '2.6s', r: 1.4 },
  { top: '34%', left: '91%', delay: '1.1s', r: 1.6 },
  { top: '52%', left: '6%', delay: '0.4s', r: 1.3 },
  { top: '58%', left: '94%', delay: '1.9s', r: 1.5 },
  { top: '76%', left: '14%', delay: '2.9s', r: 1.2 },
  { top: '80%', left: '86%', delay: '1.6s', r: 1.4 },
];

export function AnimatedSketchBackground() {
  const pathname = usePathname();
  const [ambient, setAmbient] = useState<AmbientContextState | null>(null);
  const [isHidden, setIsHidden] = useState(false);
  const [devOverride, setDevOverride] = useState<{ timeOfDay: TimeOfDay; season: Season } | null>(null);

  useEffect(() => {
    const sync = () => {
      setAmbient(detectIndianAmbientContext());
      setIsHidden(document.hidden);
    };

    sync();
    const interval = window.setInterval(sync, 60_000);
    document.addEventListener('visibilitychange', sync);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  // Keep RWA iframe embeds clean
  if (pathname?.startsWith('/embed')) {
    return null;
  }

  const activeTime = devOverride?.timeOfDay ?? ambient?.timeOfDay;
  const activeSeason = devOverride?.season ?? ambient?.season;

  return (
    <>
      <div
        aria-hidden="true"
        data-ambient-paused={isHidden ? 'true' : 'false'}
        className={`fixed inset-0 pointer-events-none select-none overflow-hidden z-0 transition-opacity duration-700 ${
          activeTime && activeSeason ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {activeTime && activeSeason && (
          <>
            {/* Top-left: Time-of-day hand-drawn illustration */}
            <div className="absolute top-12 sm:top-16 -left-3 sm:left-2 lg:left-5 xl:left-10 w-36 sm:w-48 lg:w-60 xl:w-68 opacity-35 sm:opacity-50 lg:opacity-70">
              <TimeBasedIllustration timeOfDay={activeTime} />
            </div>

            {/* Top-right: Seasonal hand-drawn landscape */}
            <div className="absolute top-12 sm:top-16 -right-3 sm:right-2 lg:right-5 xl:right-10 w-36 sm:w-48 lg:w-60 xl:w-68 opacity-35 sm:opacity-50 lg:opacity-70">
              <SeasonalIllustration season={activeSeason} />
            </div>

            {/* Mid-page left & right atmospheric accents */}
            <svg
              viewBox="0 0 120 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden md:block absolute top-1/2 -translate-y-1/2 left-3 w-28 lg:w-36 opacity-40 sketch-drift"
            >
              <path
                d="M 14 48 C 16 40, 26 37, 32 42 C 38 33, 54 34, 58 43 C 66 43, 72 49, 66 54 C 50 56, 26 56, 14 48 Z"
                stroke="hsl(var(--primary-500) / 0.65)"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M 78 24 Q 82 19, 86 24 Q 90 19, 94 24"
                stroke="hsl(var(--primary-400) / 0.7)"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </svg>

            <svg
              viewBox="0 0 120 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden md:block absolute top-1/2 -translate-y-1/2 right-3 w-28 lg:w-36 opacity-40 sketch-drift-reverse"
            >
              <path
                d="M 28 52 C 32 42, 46 39, 54 45 C 62 36, 80 38, 84 48 C 94 48, 98 55, 90 59 C 70 61, 42 61, 28 52 Z"
                stroke="hsl(var(--primary-500) / 0.65)"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </svg>

            {/* Full-viewport seasonal & night particle layer */}
            {activeTime === 'night' &&
              FULL_PAGE_STARS.map((s, i) => (
                <span
                  key={`star-${i}`}
                  className="absolute rounded-full bg-primary-400 sketch-twinkle"
                  style={{
                    top: s.top,
                    left: s.left,
                    width: `${s.r * 2}px`,
                    height: `${s.r * 2}px`,
                    animationDelay: s.delay,
                  }}
                />
              ))}

            {activeSeason === 'winter' &&
              FULL_PAGE_SNOW.map((p, i) => (
                <svg
                  key={`snow-${i}`}
                  viewBox="0 0 12 12"
                  fill="none"
                  className="absolute -top-6 sketch-snow-screen"
                  style={
                    {
                      left: p.left,
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      '--fall-dur': p.dur,
                      '--snow-drift': p.drift,
                      animationDelay: p.delay,
                    } as CSSProperties
                  }
                >
                  <path
                    d="M 6 1 L 6 11 M 1 6 L 11 6 M 2.5 2.5 L 9.5 9.5 M 9.5 2.5 L 2.5 9.5"
                    stroke="hsl(var(--primary-400))"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                </svg>
              ))}

            {activeSeason === 'monsoon' &&
              FULL_PAGE_RAIN.map((r, i) => (
                <span
                  key={`rain-${i}`}
                  className="absolute -top-8 w-px bg-gradient-to-b from-transparent via-primary-400/60 to-primary-400/20 sketch-rain-screen"
                  style={
                    {
                      left: r.left,
                      height: `${r.h}px`,
                      transform: 'rotate(14deg)',
                      '--fall-dur': r.dur,
                      animationDelay: r.delay,
                    } as CSSProperties
                  }
                />
              ))}

            {(activeSeason === 'autumn' || activeSeason === 'spring') &&
              FULL_PAGE_LEAVES.map((l, i) => (
                <svg
                  key={`leaf-${i}`}
                  viewBox="0 0 14 14"
                  fill="none"
                  className="absolute -top-6 w-3.5 h-3.5 sketch-leaf-screen"
                  style={
                    {
                      left: l.left,
                      '--fall-dur': l.dur,
                      '--leaf-sway': l.sway,
                      animationDelay: l.delay,
                    } as CSSProperties
                  }
                >
                  <path
                    d="M 2 7 Q 8 2, 12 7 Q 7 12, 2 7 Z"
                    stroke="hsl(var(--primary-400))"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              ))}

            {/* Bottom full-width hand-drawn landscape horizon */}
            <svg
              viewBox="0 0 1440 90"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute bottom-0 inset-x-0 w-full h-16 sm:h-20 opacity-35 sm:opacity-45"
            >
              <path
                d="M 0 76 Q 160 44, 340 70 Q 520 50, 720 74 Q 940 42, 1140 68 Q 1300 48, 1440 72"
                stroke="hsl(var(--primary-500) / 0.55)"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M 0 82 Q 240 66, 480 80 Q 760 62, 1040 80 Q 1260 66, 1440 80"
                stroke="hsl(var(--primary-400) / 0.35)"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </>
        )}
      </div>

      {/* Development-only preview switcher (never rendered in production) */}
      {IS_DEV && activeTime && activeSeason && (
        <div className="fixed bottom-3 left-3 z-50 pointer-events-auto rounded-md border border-primary-500/40 bg-neutral-950/90 backdrop-blur-md p-2.5 text-[11px] font-mono text-neutral-300 shadow-xl max-w-xs">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-primary-400 font-semibold">
              DEV AMBIENT ({activeTime} · {activeSeason})
            </span>
            {devOverride && (
              <button
                type="button"
                onClick={() => setDevOverride(null)}
                className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200"
              >
                Live IST
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {DEV_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setDevOverride({ timeOfDay: p.time, season: p.season })}
                className="px-1.5 py-0.5 rounded border border-neutral-800 bg-neutral-900 hover:border-primary-500/60 text-[10px] text-neutral-300"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
