'use client';

import type { CSSProperties } from 'react';
import { TIME_LABELS, type TimeOfDay } from '@/lib/ambient-context';

interface TimeBasedIllustrationProps {
  timeOfDay: TimeOfDay;
}

const GOLD = 'hsl(var(--primary-400))';
const GOLD_MUTED = 'hsl(var(--primary-500) / 0.55)';

export function TimeBasedIllustration({ timeOfDay }: TimeBasedIllustrationProps) {
  return (
    <div className="relative w-full h-full select-none">
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="ambientSunGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary-400))" stopOpacity="0.22" />
            <stop offset="65%" stopColor="hsl(var(--primary-500))" stopOpacity="0.06" />
            <stop offset="100%" stopColor="hsl(var(--primary-500))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {timeOfDay === 'morning' && (
          <g>
            {/* Subtle sunrise glow */}
            <circle cx="118" cy="142" r="78" fill="url(#ambientSunGlow)" />

            {/* Horizon sketch line */}
            <path
              d="M 18 156 Q 74 152, 126 155 T 238 153"
              stroke={GOLD_MUTED}
              strokeWidth="1.2"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 240 } as CSSProperties}
            />

            {/* Rising sun & rays */}
            <g className="sketch-sun-rise">
              <path
                d="M 86 154 C 84 128, 98 114, 118 114 C 138 114, 152 128, 150 154"
                stroke={GOLD}
                strokeWidth="1.7"
                strokeLinecap="round"
                className="sketch-draw"
                style={{ '--dash-len': 140 } as CSSProperties}
              />
              {/* Hand-drawn rays appearing sequentially */}
              {[
                { d: 'M 118 102 L 118 86', delay: '0.2s' },
                { d: 'M 94 110 L 83 97', delay: '0.35s' },
                { d: 'M 142 110 L 153 97', delay: '0.5s' },
                { d: 'M 76 130 L 60 124', delay: '0.65s' },
                { d: 'M 160 130 L 176 124', delay: '0.8s' },
              ].map((ray, i) => (
                <path
                  key={i}
                  d={ray.d}
                  stroke={GOLD}
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  className="sketch-draw"
                  style={{ '--dash-len': 32, animationDelay: ray.delay } as CSSProperties}
                />
              ))}
            </g>

            {/* Drifting hand-drawn clouds */}
            <g className="sketch-drift" opacity="0.72">
              <path
                d="M 30 78 C 30 71, 39 68, 44 72 C 48 64, 62 65, 65 73 C 72 72, 77 77, 74 82 C 62 84, 41 84, 30 78 Z"
                stroke={GOLD_MUTED}
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g className="sketch-drift-reverse" opacity="0.6">
              <path
                d="M 168 62 C 169 56, 177 54, 181 58 C 186 52, 198 53, 200 60 C 206 60, 209 65, 205 68 C 194 69, 177 69, 168 62 Z"
                stroke={GOLD_MUTED}
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Small flying birds */}
            <g className="sketch-bird-fly">
              <path
                d="M 52 104 Q 57 98, 62 104 Q 67 98, 72 104"
                stroke={GOLD}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M 78 92 Q 82 87, 86 92 Q 90 87, 94 92"
                stroke={GOLD_MUTED}
                strokeWidth="1.05"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {timeOfDay === 'afternoon' && (
          <g>
            <circle cx="115" cy="95" r="72" fill="url(#ambientSunGlow)" />

            {/* Bright hand-drawn sun */}
            <path
              d="M 115 64 C 132 63, 146 77, 145 95 C 146 112, 131 127, 114 126 C 97 127, 84 112, 85 95 C 84 78, 98 63, 115 64 Z"
              stroke={GOLD}
              strokeWidth="1.75"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 210 } as CSSProperties}
            />

            {/* Gently expanding/contracting rays */}
            <g className="sketch-pulse-rays">
              {[
                'M 115 53 L 115 36',
                'M 115 137 L 115 153',
                'M 73 95 L 56 95',
                'M 157 95 L 174 95',
                'M 85 65 L 73 53',
                'M 145 65 L 157 53',
                'M 85 125 L 73 137',
                'M 145 125 L 157 137',
              ].map((d, i) => (
                <path key={i} d={d} stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
              ))}
            </g>

            {/* Minimal heat-wave lines */}
            <path
              d="M 46 168 Q 76 161, 106 168 T 166 167 T 212 169"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
              className="sketch-heatwave"
            />
            <path
              d="M 62 181 Q 92 175, 122 181 T 182 180"
              stroke={GOLD_MUTED}
              strokeWidth="1"
              strokeLinecap="round"
              className="sketch-heatwave"
              style={{ animationDelay: '1.6s' }}
            />

            {/* Slow drifting motes */}
            <circle cx="52" cy="70" r="1.4" fill={GOLD} className="sketch-drift" opacity="0.5" />
            <circle cx="182" cy="116" r="1.2" fill={GOLD} className="sketch-drift-reverse" opacity="0.45" />
          </g>
        )}

        {timeOfDay === 'evening' && (
          <g>
            <circle cx="116" cy="148" r="76" fill="url(#ambientSunGlow)" />

            {/* Setting sun descending */}
            <g className="sketch-sun-set">
              <path
                d="M 88 150 C 89 127, 102 117, 116 117 C 132 117, 144 128, 144 150"
                stroke={GOLD}
                strokeWidth="1.65"
                strokeLinecap="round"
                className="sketch-draw"
                style={{ '--dash-len': 130 } as CSSProperties}
              />
              <path d="M 116 106 L 116 95" stroke={GOLD_MUTED} strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 92 116 L 83 108" stroke={GOLD_MUTED} strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 140 116 L 149 108" stroke={GOLD_MUTED} strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* Minimal dusk hills */}
            <path
              d="M 16 156 Q 58 136, 98 153 Q 144 139, 192 154 Q 218 148, 240 155"
              stroke={GOLD}
              strokeWidth="1.3"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 260 } as CSSProperties}
            />

            {/* Dusk clouds & birds */}
            <g className="sketch-drift" opacity="0.65">
              <path
                d="M 36 86 C 46 81, 66 81, 78 86"
                stroke={GOLD_MUTED}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M 156 76 C 168 70, 190 71, 202 77"
                stroke={GOLD_MUTED}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </g>
            <g className="sketch-bird-fly">
              <path
                d="M 134 94 Q 139 89, 144 94 Q 149 89, 154 94"
                stroke={GOLD}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {timeOfDay === 'night' && (
          <g>
            {/* Hand-drawn crescent moon */}
            <path
              d="M 124 62 C 102 66, 92 86, 98 106 C 104 126, 126 135, 144 126 C 127 127, 114 114, 112 97 C 110 81, 116 70, 124 62 Z"
              stroke={GOLD}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sketch-draw"
              style={{ '--dash-len': 220 } as CSSProperties}
            />

            {/* Minimal night ridge */}
            <path
              d="M 18 164 Q 62 146, 108 162 Q 154 148, 200 163 Q 222 156, 240 162"
              stroke={GOLD_MUTED}
              strokeWidth="1.2"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 250 } as CSSProperties}
            />

            {/* Twinkling stars */}
            {[
              { cx: 56, cy: 66, r: 1.8, delay: '0s' },
              { cx: 168, cy: 58, r: 2.1, delay: '1.1s' },
              { cx: 194, cy: 102, r: 1.5, delay: '2.2s' },
              { cx: 44, cy: 118, r: 1.4, delay: '0.6s' },
              { cx: 78, cy: 48, r: 1.2, delay: '1.8s' },
              { cx: 156, cy: 118, r: 1.5, delay: '2.7s' },
            ].map((s, i) => (
              <circle
                key={i}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill={GOLD}
                className="sketch-twinkle"
                style={{ animationDelay: s.delay }}
              />
            ))}

            {/* 4-point hand-drawn sparkle star */}
            <path
              d="M 180 76 L 180 86 M 175 81 L 185 81"
              stroke={GOLD}
              strokeWidth="1.1"
              strokeLinecap="round"
              className="sketch-twinkle"
              style={{ animationDelay: '0.8s' }}
            />

            {/* Occasional subtle shooting star */}
            <line
              x1="210"
              y1="44"
              x2="188"
              y2="55"
              stroke={GOLD}
              strokeWidth="1.2"
              strokeLinecap="round"
              className="sketch-shooting-star"
            />
          </g>
        )}

        {/* Handwritten time label */}
        <text
          x="118"
          y="192"
          textAnchor="middle"
          fill={GOLD}
          opacity="0.82"
          fontSize="24"
          className="font-handwritten"
          style={{ letterSpacing: '0.03em' }}
        >
          {TIME_LABELS[timeOfDay]}
        </text>
      </svg>
    </div>
  );
}
