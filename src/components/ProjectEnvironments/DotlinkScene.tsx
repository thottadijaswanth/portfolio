import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const PUZZLE_MODES = [
  {
    id: 'classic',
    label: 'Classic 5×5 · Seed #0491',
    tier: 'Beginner · Level 3',
    paths: [
      { color: '#c84b3e', d: 'M30 30 V130 H90', dots: [[30, 30], [90, 130]] },
      { color: '#3b82c4', d: 'M150 30 V150 H110', dots: [[150, 30], [110, 150]] },
      { color: '#4f9a64', d: 'M60 60 H120 V90 H60', dots: [[60, 60], [60, 90]] },
      { color: '#e5bb68', d: 'M30 150 H60 V120 H150', dots: [[30, 150], [150, 120]] },
    ],
    stats: 'Solver: 4/4 Pairs · Orthogonal · Validated',
  },
  {
    id: 'daily',
    label: 'Daily Challenge · 7×7 Grid',
    tier: 'Offline Date Seed',
    paths: [
      { color: '#c84b3e', d: 'M26 26 H154 V70', dots: [[26, 26], [154, 70]] },
      { color: '#3b82c4', d: 'M26 56 V154 H96', dots: [[26, 56], [96, 154]] },
      { color: '#4f9a64', d: 'M58 56 H124 V124 H58', dots: [[58, 56], [58, 124]] },
      { color: '#e5bb68', d: 'M154 98 V154 H124', dots: [[154, 98], [124, 154]] },
    ],
    stats: 'Daily Hint Budget: 5 / 5 · Zero Network',
  },
] as const;

export const DotlinkScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [modeIdx, setModeIdx] = useState(0);
  const mode = PUZZLE_MODES[modeIdx];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const pathEls = rootRef.current?.querySelectorAll('.dlk-path');
      pathEls?.forEach((el) => {
        if (el instanceof SVGGeometryElement) {
          const len = el.getTotalLength();
          gsap.fromTo(
            el,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 0.72, ease: 'power2.out' },
          );
        }
      });

      gsap.fromTo(
        '.dlk-dot',
        { scale: 0.5, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.36, stagger: 0.05, ease: 'back.out(1.7)' },
      );

      gsap.fromTo(
        '.dlk-metric-card',
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out', delay: 0.12 },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [modeIdx, reducedMotion, replayToken]);

  return (
    <div ref={rootRef}>
      <div className="env-inline-tabs" role="tablist" aria-label="Dotlink puzzle modes">
        {PUZZLE_MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={idx === modeIdx}
            className={`env-inline-tab ${idx === modeIdx ? 'is-active' : ''}`}
            onClick={() => setModeIdx(idx)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="dlk-scene" aria-label="Dotlink procedural puzzle solver visualization">
        <div className="dlk-board-frame">
          <svg viewBox="0 0 180 180" className="dlk-grid-svg" fill="none" aria-hidden="true">
            {/* Subtle square grid */}
            <g stroke="#c8963e" strokeOpacity="0.24" strokeWidth="1">
              <rect x="14" y="14" width="152" height="152" rx="4" />
              <line x1="44" y1="14" x2="44" y2="166" />
              <line x1="74" y1="14" x2="74" y2="166" />
              <line x1="104" y1="14" x2="104" y2="166" />
              <line x1="134" y1="14" x2="134" y2="166" />
              <line x1="14" y1="44" x2="166" y2="44" />
              <line x1="14" y1="74" x2="166" y2="74" />
              <line x1="14" y1="104" x2="166" y2="104" />
              <line x1="14" y1="134" x2="166" y2="134" />
            </g>

            {mode.paths.map((p, idx) => (
              <g key={idx}>
                <path
                  d={p.d}
                  stroke={p.color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="dlk-path"
                />
                {p.dots.map(([cx, cy], dIdx) => (
                  <circle
                    key={dIdx}
                    cx={cx}
                    cy={cy}
                    r="8.5"
                    fill={p.color}
                    stroke="#f7ead0"
                    strokeWidth="1.5"
                    className="dlk-dot"
                  />
                ))}
              </g>
            ))}
          </svg>
        </div>

        <div className="dlk-metrics">
          <div className="dlk-metric-card">
            <strong>{mode.tier}</strong>
            <span>{mode.stats}</span>
          </div>
          <div className="dlk-metric-card">
            <strong>Constraint Engine</strong>
            <span>Backbite &amp; Warnsdorff generation · MRV backtracking &amp; BFS pruning</span>
          </div>
          <div className="dlk-metric-card">
            <strong>Offline-First Storage</strong>
            <span>SharedPreferences persistence · Deterministic seeds · 5 Daily Hints</span>
          </div>
        </div>
      </div>
    </div>
  );
};
