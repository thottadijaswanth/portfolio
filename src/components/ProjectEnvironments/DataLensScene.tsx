import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const VIEW_MODES = [
  { id: 'overview', label: 'Pipeline & Charts', bars: [48, 76, 68, 92, 54, 34], score: '99.5 / 100', pct: '84%' },
  { id: 'outliers', label: 'IQR Outlier Clean', bars: [62, 84, 72, 78, 66, 48], score: '99.8 / 100', pct: '92%' },
] as const;

export const DataLensScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [modeIdx, setModeIdx] = useState(0);
  const activeMode = VIEW_MODES[modeIdx];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dl-particle',
        { x: -16, opacity: 0.15 },
        {
          x: 210,
          opacity: 0.95,
          duration: 1.75,
          stagger: { each: 0.22, repeat: -1 },
          ease: 'sine.inOut',
        },
      );

      gsap.fromTo(
        '.dl-bar',
        { scaleY: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.65, stagger: 0.07, ease: 'power3.out', delay: 0.1 },
      );

      const donut = rootRef.current?.querySelector('.dl-donut-ring');
      if (donut instanceof SVGGeometryElement) {
        const len = donut.getTotalLength();
        const frac = modeIdx === 0 ? 0.16 : 0.08;
        gsap.fromTo(
          donut,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: len * frac, duration: 0.95, ease: 'power2.out', delay: 0.18 },
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [modeIdx, reducedMotion, replayToken]);

  return (
    <div ref={rootRef}>
      <div className="env-inline-tabs" role="tablist" aria-label="DataLens interactive modes">
        {VIEW_MODES.map((m, idx) => (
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

      <div className="dl-scene" aria-label="DataLens analytics pipeline animation">
        <div className="dl-pipeline">
          <div className="dl-stream-box">
            <span>CSV / XLSX</span>
            {!reducedMotion && (
              <>
                <span className="dl-particle" style={{ top: '26%' }} />
                <span className="dl-particle" style={{ top: '50%' }} />
                <span className="dl-particle" style={{ top: '72%' }} />
              </>
            )}
            <span>{modeIdx === 0 ? 'Pandas / FastAPI' : 'IQR Outlier Filter'}</span>
          </div>
          <div className="dl-quality-pill">
            <span>Transparent Quality Score</span>
            <strong>{activeMode.score}</strong>
          </div>
        </div>

        <div className="dl-charts-panel">
          <svg viewBox="0 0 180 96" className="dl-chart-svg" fill="none" aria-hidden="true">
            <line x1="12" y1="84" x2="170" y2="84" stroke="#c8963e" strokeOpacity="0.45" />
            {activeMode.bars.map((h, idx) => (
              <rect
                key={idx}
                className="dl-bar"
                x={20 + idx * 24}
                y={84 - h * 0.75}
                width="14"
                height={h * 0.75}
                rx="2"
                fill={modeIdx === 0 ? '#e5bb68' : '#a9dec0'}
                fillOpacity={0.82}
              />
            ))}
          </svg>

          <svg viewBox="0 0 90 90" className="dl-chart-svg" fill="none" aria-hidden="true">
            <circle cx="45" cy="45" r="28" stroke="#3c2919" strokeWidth="10" />
            <circle
              cx="45"
              cy="45"
              r="28"
              stroke="#c8963e"
              strokeWidth="10"
              strokeLinecap="round"
              className="dl-donut-ring"
              transform="rotate(-90 45 45)"
            />
            <text
              x="45"
              y="49"
              textAnchor="middle"
              fill="#f5e6c4"
              fontSize="12"
              fontFamily="Cinzel, serif"
            >
              {activeMode.pct}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
