'use client';

import { useEffect, useState } from 'react';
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
            {/* Left margin: Time-of-day hand-drawn illustration */}
            <div className="absolute top-16 sm:top-24 -left-4 sm:left-2 lg:left-5 xl:left-10 w-36 sm:w-44 lg:w-56 xl:w-64 opacity-20 sm:opacity-35 lg:opacity-55">
              <TimeBasedIllustration timeOfDay={activeTime} />
            </div>

            {/* Right margin: Seasonal hand-drawn landscape */}
            <div className="absolute top-16 sm:top-24 -right-4 sm:right-2 lg:right-5 xl:right-10 w-36 sm:w-44 lg:w-56 xl:w-64 opacity-20 sm:opacity-35 lg:opacity-55">
              <SeasonalIllustration season={activeSeason} />
            </div>

            {/* Bottom-left minimal decorative ridge */}
            <svg
              viewBox="0 0 220 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden md:block absolute bottom-3 left-3 w-48 lg:w-56 opacity-25"
            >
              <path
                d="M 8 58 Q 54 34, 96 52 Q 138 38, 184 56 L 212 58"
                stroke="hsl(var(--primary-500) / 0.6)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="42" cy="24" r="1.3" fill="hsl(var(--primary-400))" opacity="0.6" />
              <circle cx="154" cy="20" r="1.1" fill="hsl(var(--primary-400))" opacity="0.5" />
            </svg>

            {/* Bottom-right minimal decorative ridge */}
            <svg
              viewBox="0 0 220 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden md:block absolute bottom-3 right-3 w-48 lg:w-56 opacity-25"
            >
              <path
                d="M 8 58 Q 52 44, 96 55 Q 144 32, 192 54 L 214 58"
                stroke="hsl(var(--primary-500) / 0.6)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M 164 26 Q 168 22, 172 26 Q 176 22, 180 26"
                stroke="hsl(var(--primary-400))"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.55"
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
