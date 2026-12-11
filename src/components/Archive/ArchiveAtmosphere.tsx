import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ChapterId } from '../../types/portfolio';
import './ArchiveAtmosphere.css';

const ArchiveSpatialCanvas = lazy(() => import('./ArchiveSpatialCanvas'));

interface ArchiveAtmosphereProps {
  reducedMotion: boolean;
  activeChapter?: ChapterId;
  chapterIndex?: number;
}

const GOLDEN_DUST_MOTES = [
  { left: '11%', top: '22%', delay: '0s', duration: '13s', size: 3, bright: true },
  { left: '19%', top: '64%', delay: '2.1s', duration: '17s', size: 2, bright: false },
  { left: '28%', top: '34%', delay: '3.6s', duration: '14s', size: 3, bright: true },
  { left: '36%', top: '16%', delay: '1.1s', duration: '16s', size: 2, bright: false },
  { left: '44%', top: '72%', delay: '4.5s', duration: '18s', size: 3, bright: true },
  { left: '51%', top: '28%', delay: '0.6s', duration: '15s', size: 3, bright: true },
  { left: '59%', top: '54%', delay: '2.9s', duration: '19s', size: 2, bright: false },
  { left: '66%', top: '20%', delay: '5.1s', duration: '14s', size: 3, bright: true },
  { left: '74%', top: '66%', delay: '1.7s', duration: '16s', size: 2, bright: false },
  { left: '82%', top: '32%', delay: '3.9s', duration: '15s', size: 3, bright: true },
  { left: '89%', top: '58%', delay: '0.9s', duration: '20s', size: 2, bright: false },
  { left: '15%', top: '48%', delay: '6.2s', duration: '16s', size: 2, bright: false },
  { left: '41%', top: '42%', delay: '2.4s', duration: '14s', size: 3, bright: true },
  { left: '62%', top: '82%', delay: '4.2s', duration: '17s', size: 2, bright: false },
  { left: '78%', top: '84%', delay: '1.4s', duration: '18s', size: 3, bright: true },
  { left: '24%', top: '82%', delay: '3.2s', duration: '16s', size: 2, bright: false },
];

export const ArchiveAtmosphere: React.FC<ArchiveAtmosphereProps> = ({
  reducedMotion,
  activeChapter = 'author',
  chapterIndex = 0,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [allowSpatial3D, setAllowSpatial3D] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setAllowSpatial3D(false);
      return;
    }
    const update = () => {
      setAllowSpatial3D(window.innerWidth >= 768);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 18;
      targetY = (e.clientY / window.innerHeight - 0.5) * 12;
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          if (containerRef.current) {
            containerRef.current.style.setProperty('--parallax-x', `${targetX.toFixed(1)}px`);
            containerRef.current.style.setProperty('--parallax-y', `${targetY.toFixed(1)}px`);
          }
        });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  // Opposing layered background drift when turning chapters
  const bgOffsetX = reducedMotion ? 0 : (chapterIndex - 2) * -14;

  return (
    <div
      ref={containerRef}
      className={`archive-atmosphere archive-atmosphere--${activeChapter} ${
        reducedMotion ? 'is-reduced' : ''
      }`}
      style={{ '--chapter-drift-x': `${bgOffsetX}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      {/* LAYER 1 (Background): Gothic Cathedral Vaults, Distant Clerestory Windows & Stacks */}
      <div className="archive-layer archive-layer--bg">
        <svg
          className="archive-architecture"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Distant bookshelf columns */}
          <g stroke="#c8963e" strokeOpacity="0.065" strokeWidth="1">
            <rect x="65" y="290" width="95" height="440" />
            <line x1="65" y1="360" x2="160" y2="360" />
            <line x1="65" y1="430" x2="160" y2="430" />
            <line x1="65" y1="500" x2="160" y2="500" />
            <line x1="65" y1="570" x2="160" y2="570" />
            <rect x="1280" y="290" width="95" height="440" />
            <line x1="1280" y1="360" x2="1375" y2="360" />
            <line x1="1280" y1="430" x2="1375" y2="430" />
            <line x1="1280" y1="500" x2="1375" y2="500" />
            <line x1="1280" y1="570" x2="1375" y2="570" />
          </g>

          {/* Grand Gothic Arches & Clerestory Rose Windows */}
          <g stroke="#c8963e" strokeOpacity="0.12" strokeWidth="1.25">
            <path d="M120 900 V320 C120 170 230 70 340 50 C450 70 560 170 560 320 V900" />
            <path d="M500 900 V250 C500 110 610 25 720 10 C830 25 940 110 940 250 V900" />
            <path d="M880 900 V320 C880 170 990 70 1100 50 C1210 70 1320 170 1320 320 V900" />
            <circle cx="720" cy="215" r="88" strokeDasharray="4 6" />
            <circle cx="720" cy="215" r="62" />
            <circle cx="340" cy="225" r="46" strokeOpacity="0.08" />
            <circle cx="1100" cy="225" r="46" strokeOpacity="0.08" />
            <line x1="60" y1="710" x2="1380" y2="710" strokeOpacity="0.08" />
          </g>
        </svg>

        {/* Window Light Rays */}
        <div className="archive-light-rays">
          <div className="archive-ray archive-ray--left" />
          <div className="archive-ray archive-ray--center" />
          <div className="archive-ray archive-ray--right" />
        </div>
      </div>

      {/* LAYER 2 (Middle-ground): Drifting Distant Tomes, Floating Pages & Flickering Candelabra */}
      <div className="archive-layer archive-layer--mid">
        {!reducedMotion && (
          <div className="archive-floating-relics">
            {/* Distant gently drifting open book silhouette left */}
            <svg className="floating-relic floating-relic--book-l" viewBox="0 0 84 48" fill="none">
              <path
                d="M42 14 C30 6 14 8 4 14 V40 C16 34 30 34 42 42 C54 34 68 34 80 40 V14 C70 8 54 6 42 14 Z"
                stroke="#c8963e"
                strokeOpacity="0.24"
                strokeWidth="1.2"
                fill="#1d120b"
                fillOpacity="0.35"
              />
              <line x1="42" y1="14" x2="42" y2="42" stroke="#c8963e" strokeOpacity="0.28" />
            </svg>

            {/* Distant gently drifting open book silhouette right */}
            <svg className="floating-relic floating-relic--book-r" viewBox="0 0 84 48" fill="none">
              <path
                d="M42 14 C30 6 14 8 4 14 V40 C16 34 30 34 42 42 C54 34 68 34 80 40 V14 C70 8 54 6 42 14 Z"
                stroke="#c8963e"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                fill="#1d120b"
                fillOpacity="0.32"
              />
              <line x1="42" y1="14" x2="42" y2="42" stroke="#c8963e" strokeOpacity="0.24" />
            </svg>

            {/* Turning parchment leaf */}
            <svg className="floating-relic floating-relic--page" viewBox="0 0 42 54" fill="none">
              <path
                d="M6 6 C18 4 28 10 36 6 V46 C26 50 16 44 6 48 Z"
                stroke="#e5bb68"
                strokeOpacity="0.22"
                strokeWidth="1"
                fill="#e5c387"
                fillOpacity="0.06"
              />
              <line x1="12" y1="18" x2="30" y2="17" stroke="#e5bb68" strokeOpacity="0.16" />
              <line x1="12" y1="26" x2="28" y2="25" stroke="#e5bb68" strokeOpacity="0.14" />
              <line x1="12" y1="34" x2="25" y2="33" stroke="#e5bb68" strokeOpacity="0.12" />
            </svg>
          </div>
        )}

        {/* Dual Realistic Flickering Candles (Left & Right Flanks) */}
        <div className="archive-candle archive-candle--left">
          <div className="candle-halo" />
          <div className="candle-flame">
            <span className="candle-flame__outer" />
            <span className="candle-flame__core" />
          </div>
          <div className="candle-wax" />
        </div>

        <div className="archive-candle archive-candle--right">
          <div className="candle-halo" />
          <div className="candle-flame">
            <span className="candle-flame__outer" />
            <span className="candle-flame__core" />
          </div>
          <div className="candle-wax" />
        </div>
      </div>

      {/* Moving Candlelight Shadow & Vignette */}
      <div className={`archive-candlelight ${reducedMotion ? 'is-static' : ''}`} />
      <div className="archive-vignette" />

      {/* LAYER 3 (Foreground): Golden Illuminated Dust Motes + Selective 3D Spatial Depth */}
      {!reducedMotion && (
        <div className="archive-layer archive-layer--fg">
          {allowSpatial3D && (
            <Suspense fallback={null}>
              <ArchiveSpatialCanvas activeChapter={activeChapter} />
            </Suspense>
          )}
          <div className="archive-dust-layer">
            {GOLDEN_DUST_MOTES.map((mote, index) => (
              <span
                key={index}
                className={`archive-dust-mote ${mote.bright ? 'is-bright' : ''}`}
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  animationDelay: mote.delay,
                  animationDuration: mote.duration,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
