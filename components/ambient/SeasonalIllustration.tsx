'use client';

import type { CSSProperties } from 'react';
import { SEASON_LABELS, type Season } from '@/lib/ambient-context';

interface SeasonalIllustrationProps {
  season: Season;
}

const GOLD = 'hsl(var(--primary-400))';
const GOLD_MUTED = 'hsl(var(--primary-500) / 0.55)';

const SNOW_PARTICLES = [
  { x: 42, y: 24, r: 1.6, dur: '8.5s', delay: '0s', drift: '14px', cross: true },
  { x: 78, y: 12, r: 1.2, dur: '11s', delay: '1.8s', drift: '-10px', cross: false },
  { x: 112, y: 18, r: 1.9, dur: '9.5s', delay: '3.2s', drift: '18px', cross: true },
  { x: 146, y: 8, r: 1.3, dur: '10.2s', delay: '0.9s', drift: '-12px', cross: false },
  { x: 182, y: 22, r: 1.7, dur: '8.8s', delay: '4.1s', drift: '12px', cross: true },
  { x: 214, y: 16, r: 1.1, dur: '12s', delay: '2.4s', drift: '-14px', cross: false },
  { x: 64, y: 30, r: 1.3, dur: '9.8s', delay: '5.5s', drift: '10px', cross: false },
  { x: 164, y: 28, r: 1.4, dur: '10.6s', delay: '6.2s', drift: '-8px', cross: false },
];

const RAIN_DROPS = [
  { x: 52, y: 82, len: 13, dur: '1.9s', delay: '0s' },
  { x: 74, y: 86, len: 16, dur: '2.3s', delay: '0.5s' },
  { x: 96, y: 80, len: 12, dur: '1.7s', delay: '1.1s' },
  { x: 118, y: 88, len: 15, dur: '2.1s', delay: '0.3s' },
  { x: 140, y: 84, len: 14, dur: '2.4s', delay: '1.4s' },
  { x: 162, y: 82, len: 16, dur: '1.8s', delay: '0.8s' },
  { x: 184, y: 86, len: 13, dur: '2.2s', delay: '1.6s' },
  { x: 204, y: 84, len: 12, dur: '2.0s', delay: '0.9s' },
];

export function SeasonalIllustration({ season }: SeasonalIllustrationProps) {
  return (
    <div className="relative w-full h-full select-none">
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {season === 'winter' && (
          <g>
            {/* Hand-drawn mountain range */}
            <path
              d="M 22 156 L 68 92 L 104 136 L 148 76 L 196 138 L 222 114 L 244 156"
              stroke={GOLD}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sketch-draw"
              style={{ '--dash-len': 380 } as CSSProperties}
            />
            {/* Snow cap sketch lines */}
            <path
              d="M 134 95 L 143 102 L 149 96 L 157 103 L 163 97"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M 56 108 L 64 114 L 70 109 L 77 115"
              stroke={GOLD_MUTED}
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Pine trees */}
            {[
              { x: 46, scale: 1 },
              { x: 196, scale: 0.9 },
              { x: 218, scale: 0.72 },
            ].map((t, i) => (
              <g key={i} transform={`translate(${t.x}, 156) scale(${t.scale})`}>
                <path
                  d="M 0 0 L 0 -32 M -10 -8 L 0 -20 L 10 -8 M -8 -18 L 0 -28 L 8 -18 M -5 -26 L 0 -34 L 5 -26"
                  stroke={GOLD}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="sketch-draw"
                  style={{ '--dash-len': 140 } as CSSProperties}
                />
              </g>
            ))}

            {/* Small mountain cottage */}
            <g transform="translate(106, 156)">
              <path
                d="M -11 0 L -11 -11 L 0 -20 L 11 -11 L 11 0 Z M -3 0 L -3 -7 L 3 -7 L 3 0"
                stroke={GOLD_MUTED}
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Delicate falling snow (Antigravity seasonal touch) */}
            {SNOW_PARTICLES.map((p, i) => (
              <g
                key={i}
                className="sketch-snow-fall"
                style={
                  {
                    '--fall-dur': p.dur,
                    '--snow-drift': p.drift,
                    animationDelay: p.delay,
                  } as CSSProperties
                }
              >
                {p.cross ? (
                  <path
                    d={`M ${p.x} ${p.y - 3} L ${p.x} ${p.y + 3} M ${p.x - 3} ${p.y} L ${p.x + 3} ${p.y}`}
                    stroke={GOLD}
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                ) : (
                  <circle cx={p.x} cy={p.y} r={p.r} fill={GOLD} opacity="0.7" />
                )}
              </g>
            ))}
          </g>
        )}

        {season === 'spring' && (
          <g>
            {/* Horizon */}
            <path
              d="M 24 158 Q 130 152, 238 158"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Swaying branch & tree */}
            <g className="sketch-sway">
              <path
                d="M 86 156 C 88 128, 96 106, 114 82 M 96 122 C 112 114, 128 112, 144 102 M 102 106 C 90 96, 78 90, 68 84"
                stroke={GOLD}
                strokeWidth="1.5"
                strokeLinecap="round"
                className="sketch-draw"
                style={{ '--dash-len': 240 } as CSSProperties}
              />
              {/* Fresh leaves & blossoms */}
              {[
                { cx: 118, cy: 76 },
                { cx: 146, cy: 98 },
                { cx: 64, cy: 82 },
                { cx: 128, cy: 94 },
                { cx: 90, cy: 88 },
              ].map((b, i) => (
                <g key={i}>
                  <circle cx={b.cx} cy={b.cy} r="3.2" stroke={GOLD} strokeWidth="1.1" />
                  <circle cx={b.cx} cy={b.cy} r="1" fill={GOLD} />
                </g>
              ))}
            </g>

            {/* Drifting petals */}
            {[
              { x: 162, y: 54, dur: '8.5s', delay: '0s', sway: '16px' },
              { x: 192, y: 42, dur: '10s', delay: '2.5s', sway: '-14px' },
              { x: 136, y: 48, dur: '9.2s', delay: '4.2s', sway: '12px' },
            ].map((p, i) => (
              <ellipse
                key={i}
                cx={p.x}
                cy={p.y}
                rx="2.6"
                ry="1.4"
                stroke={GOLD}
                strokeWidth="1"
                className="sketch-leaf-fall"
                style={
                  {
                    '--fall-dur': p.dur,
                    '--leaf-sway': p.sway,
                    animationDelay: p.delay,
                  } as CSSProperties
                }
              />
            ))}

            {/* Distant spring bird */}
            <path
              d="M 184 74 Q 189 69, 194 74 Q 199 69, 204 74"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
              className="sketch-bird-fly"
            />
          </g>
        )}

        {season === 'summer' && (
          <g>
            {/* Minimal warm ridge */}
            <path
              d="M 22 158 Q 84 146, 140 156 Q 192 148, 240 157"
              stroke={GOLD}
              strokeWidth="1.35"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 260 } as CSSProperties}
            />

            {/* Summer sun arc */}
            <path
              d="M 156 154 C 156 130, 174 114, 194 114 C 214 114, 228 130, 228 154"
              stroke={GOLD}
              strokeWidth="1.55"
              strokeLinecap="round"
              className="sketch-draw"
              style={{ '--dash-len': 140 } as CSSProperties}
            />
            <g className="sketch-pulse-rays">
              <path d="M 194 102 L 194 90" stroke={GOLD} strokeWidth="1.25" strokeLinecap="round" />
              <path d="M 168 112 L 159 103" stroke={GOLD} strokeWidth="1.25" strokeLinecap="round" />
              <path d="M 220 112 L 229 103" stroke={GOLD} strokeWidth="1.25" strokeLinecap="round" />
            </g>

            {/* Heat-wave lines */}
            <path
              d="M 40 120 Q 68 113, 96 120 T 148 119"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
              className="sketch-heatwave"
            />
            <path
              d="M 52 134 Q 80 127, 108 134 T 156 133"
              stroke={GOLD_MUTED}
              strokeWidth="1.05"
              strokeLinecap="round"
              className="sketch-heatwave"
              style={{ animationDelay: '1.8s' }}
            />
          </g>
        )}

        {season === 'monsoon' && (
          <g>
            {/* Layered hand-drawn monsoon clouds */}
            <g className="sketch-drift">
              <path
                d="M 48 80 C 46 66, 62 56, 76 64 C 84 48, 110 48, 118 62 C 130 50, 156 54, 162 68 C 176 65, 190 74, 184 84 C 154 88, 78 88, 48 80 Z"
                stroke={GOLD}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sketch-draw"
                style={{ '--dash-len': 360 } as CSSProperties}
              />
            </g>
            <g className="sketch-drift-reverse" opacity="0.68">
              <path
                d="M 122 68 C 126 56, 144 52, 154 60 C 166 52, 186 58, 188 70 C 200 70, 206 78, 198 84"
                stroke={GOLD_MUTED}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </g>

            {/* Infrequent subtle lightning outline */}
            <path
              d="M 124 86 L 114 108 L 126 108 L 116 132"
              stroke={GOLD}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sketch-lightning"
            />

            {/* Multi-speed diagonal rain strokes */}
            {RAIN_DROPS.map((r, i) => (
              <line
                key={i}
                x1={r.x}
                y1={r.y}
                x2={r.x - 4}
                y2={r.y + r.len}
                stroke={GOLD}
                strokeWidth="1.1"
                strokeLinecap="round"
                className="sketch-rain-fall"
                style={
                  {
                    '--fall-dur': r.dur,
                    animationDelay: r.delay,
                  } as CSSProperties
                }
              />
            ))}

            {/* Puddle & ripple rings at base */}
            <path
              d="M 44 162 Q 124 157, 214 162"
              stroke={GOLD_MUTED}
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <ellipse
              cx="118"
              cy="163"
              rx="14"
              ry="3"
              stroke={GOLD}
              strokeWidth="1"
              className="sketch-ripple"
            />
            <ellipse
              cx="166"
              cy="163"
              rx="11"
              ry="2.5"
              stroke={GOLD_MUTED}
              strokeWidth="1"
              className="sketch-ripple"
              style={{ animationDelay: '1.7s' }}
            />
          </g>
        )}

        {season === 'autumn' && (
          <g>
            {/* Minimal autumn horizon */}
            <path
              d="M 24 158 Q 130 153, 236 158"
              stroke={GOLD_MUTED}
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Slender autumn tree with gentle branch sway */}
            <g className="sketch-sway">
              <path
                d="M 122 157 C 121 130, 124 106, 128 80 M 123 116 C 106 104, 92 98, 78 90 M 125 104 C 142 94, 158 88, 170 78 M 122 92 C 114 80, 108 70, 100 62"
                stroke={GOLD}
                strokeWidth="1.5"
                strokeLinecap="round"
                className="sketch-draw"
                style={{ '--dash-len': 260 } as CSSProperties}
              />
            </g>

            {/* Falling rotating autumn leaves */}
            {[
              { x: 82, y: 74, dur: '7.8s', delay: '0s', sway: '16px' },
              { x: 158, y: 68, dur: '9.4s', delay: '1.9s', sway: '-14px' },
              { x: 112, y: 58, dur: '8.6s', delay: '3.4s', sway: '18px' },
              { x: 176, y: 84, dur: '10.2s', delay: '4.8s', sway: '-12px' },
              { x: 64, y: 92, dur: '8.2s', delay: '2.6s', sway: '14px' },
            ].map((leaf, i) => (
              <path
                key={i}
                d={`M ${leaf.x} ${leaf.y} Q ${leaf.x + 5} ${leaf.y - 3}, ${leaf.x + 7} ${leaf.y + 2} Q ${leaf.x + 2} ${leaf.y + 5}, ${leaf.x} ${leaf.y} Z`}
                stroke={GOLD}
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sketch-leaf-fall"
                style={
                  {
                    '--fall-dur': leaf.dur,
                    '--leaf-sway': leaf.sway,
                    animationDelay: leaf.delay,
                  } as CSSProperties
                }
              />
            ))}
          </g>
        )}

        {/* Handwritten season label */}
        <text
          x="130"
          y="192"
          textAnchor="middle"
          fill={GOLD}
          opacity="0.82"
          fontSize="24"
          className="font-handwritten"
          style={{ letterSpacing: '0.03em' }}
        >
          {SEASON_LABELS[season]}
        </text>
      </svg>
    </div>
  );
}
