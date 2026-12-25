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
  { left: '9%', top: '20%', delay: '0s', duration: '14s', size: 3, bright: true },
  { left: '17%', top: '62%', delay: '2.1s', duration: '18s', size: 2, bright: false },
  { left: '26%', top: '32%', delay: '3.6s', duration: '15s', size: 3, bright: true },
  { left: '35%', top: '15%', delay: '1.1s', duration: '17s', size: 2, bright: false },
  { left: '43%', top: '74%', delay: '4.5s', duration: '19s', size: 3, bright: true },
  { left: '52%', top: '26%', delay: '0.6s', duration: '15s', size: 3, bright: true },
  { left: '60%', top: '52%', delay: '2.9s', duration: '20s', size: 2, bright: false },
  { left: '67%', top: '18%', delay: '5.1s', duration: '14s', size: 3, bright: true },
  { left: '76%', top: '65%', delay: '1.7s', duration: '16s', size: 2, bright: false },
  { left: '84%', top: '30%', delay: '3.9s', duration: '15s', size: 3, bright: true },
  { left: '91%', top: '56%', delay: '0.9s', duration: '21s', size: 2, bright: false },
  { left: '14%', top: '46%', delay: '6.2s', duration: '16s', size: 2, bright: false },
  { left: '40%', top: '40%', delay: '2.4s', duration: '14s', size: 3, bright: true },
  { left: '64%', top: '80%', delay: '4.2s', duration: '17s', size: 2, bright: false },
  { left: '79%', top: '82%', delay: '1.4s', duration: '18s', size: 3, bright: true },
  { left: '23%', top: '80%', delay: '3.2s', duration: '16s', size: 2, bright: false },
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

    const canRun3D =
      window.innerWidth >= 900 &&
      (typeof navigator.hardwareConcurrency !== 'number' || navigator.hardwareConcurrency >= 4);

    if (!canRun3D) {
      setAllowSpatial3D(false);
      return;
    }

    // Defer WebGL initialization until after initial paint so Lighthouse FCP remains instant
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setAllowSpatial3D(true);
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    let timerId = 0;
    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleId = idleWindow.requestIdleCallback(activate, { timeout: 1400 });
    } else {
      timerId = window.setTimeout(activate, 750);
    }

    const onResize = () => {
      if (window.innerWidth < 900) setAllowSpatial3D(false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelled = true;
      if (idleId && typeof idleWindow.cancelIdleCallback === 'function') {
        idleWindow.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 20;
      targetY = (e.clientY / window.innerHeight - 0.5) * 14;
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

  const bgOffsetX = reducedMotion ? 0 : (chapterIndex - 2) * -16;

  return (
    <div
      ref={containerRef}
      className={`archive-atmosphere archive-atmosphere--${activeChapter} ${
        reducedMotion ? 'is-reduced' : ''
      }`}
      style={{ '--chapter-drift-x': `${bgOffsetX}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      {/* LAYER 1 (Background): Monumental Gothic Cathedral Vaults, Clerestory Rose & Flanking Stacks */}
      <div className="archive-layer archive-layer--bg">
        <svg
          className="archive-architecture"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <radialGradient id="sanctumRoseGlow" cx="50%" cy="24%" r="36%">
              <stop offset="0%" stopColor="#e7be6a" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#c8963e" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0a0704" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#sanctumRoseGlow)" />

          {/* Multi-tier Towering Archive Bookcase Colonnades (Left & Right) */}
          <g stroke="#c8963e" strokeOpacity="0.09" strokeWidth="1">
            {/* Left Alcove Stack */}
            <rect x="44" y="180" width="132" height="580" />
            <rect x="54" y="192" width="112" height="556" strokeOpacity="0.06" />
            <line x1="54" y1="265" x2="166" y2="265" />
            <line x1="54" y1="340" x2="166" y2="340" />
            <line x1="54" y1="415" x2="166" y2="415" />
            <line x1="54" y1="490" x2="166" y2="490" />
            <line x1="54" y1="565" x2="166" y2="565" />
            <line x1="54" y1="640" x2="166" y2="640" />
            {/* Vertical tome spine hints on left shelves */}
            <path d="M68 205v60M82 212v53M96 202v63M118 208v57M135 210v55M150 204v61" strokeOpacity="0.055" />
            <path d="M64 352v63M78 358v57M98 348v67M114 354v61M130 350v65M148 356v59" strokeOpacity="0.055" />

            {/* Right Alcove Stack */}
            <rect x="1264" y="180" width="132" height="580" />
            <rect x="1274" y="192" width="112" height="556" strokeOpacity="0.06" />
            <line x1="1274" y1="265" x2="1386" y2="265" />
            <line x1="1274" y1="340" x2="1386" y2="340" />
            <line x1="1274" y1="415" x2="1386" y2="415" />
            <line x1="1274" y1="490" x2="1386" y2="490" />
            <line x1="1274" y1="565" x2="1386" y2="565" />
            <line x1="1274" y1="640" x2="1386" y2="640" />
            <path d="M1288 205v60M1304 212v53M1320 202v63M1340 208v57M1356 210v55M1370 204v61" strokeOpacity="0.055" />
            <path d="M1284 352v63M1300 358v57M1318 348v67M1336 354v61M1352 350v65M1368 356v59" strokeOpacity="0.055" />
          </g>

          {/* Ribbed Gothic Nave Arches & Pointed Tracery */}
          <g stroke="#c8963e" strokeOpacity="0.14" strokeWidth="1.25">
            <path d="M196 900 V310 C196 155 290 58 390 36 C490 58 584 155 584 310 V900" />
            <path d="M476 900 V235 C476 96 598 16 720 4 C842 16 964 96 964 235 V900" />
            <path d="M856 900 V310 C856 155 950 58 1050 36 C1150 58 1244 155 1244 310 V900" />

            {/* Inner arch ribs */}
            <path d="M494 900 V248 C494 120 606 38 720 26 C834 38 946 120 946 248 V900" strokeOpacity="0.08" />

            {/* Grand Clerestory Rose Window Tracery */}
            <circle cx="720" cy="202" r="96" strokeDasharray="4 6" strokeOpacity="0.14" />
            <circle cx="720" cy="202" r="70" strokeOpacity="0.16" />
            <circle cx="720" cy="202" r="24" strokeOpacity="0.15" />
            <path d="M720 106 V298 M624 202 H816 M652 134 L788 270 M788 134 L652 270" strokeOpacity="0.08" />

            {/* Side Lancet Oculi */}
            <circle cx="390" cy="210" r="46" strokeOpacity="0.1" />
            <circle cx="390" cy="210" r="28" strokeDasharray="3 4" strokeOpacity="0.08" />
            <circle cx="1050" cy="210" r="46" strokeOpacity="0.1" />
            <circle cx="1050" cy="210" r="28" strokeDasharray="3 4" strokeOpacity="0.08" />

            {/* Upper Gallery Balustrade Horizon */}
            <line x1="40" y1="735" x2="1400" y2="735" strokeOpacity="0.1" />
            <line x1="40" y1="752" x2="1400" y2="752" strokeOpacity="0.06" />
          </g>
        </svg>

        {/* Atmospheric Volumetric Clerestory Light Shafts */}
        <div className="archive-light-rays">
          <div className="archive-ray archive-ray--left" />
          <div className="archive-ray archive-ray--center" />
          <div className="archive-ray archive-ray--right" />
        </div>
      </div>

      {/* LAYER 2 (Middle-ground): Atmospheric Mist, Drifting Manuscripts & Ornate Candelabra */}
      <div className="archive-layer archive-layer--mid">
        <div className="archive-sanctum-fog" />

        {!reducedMotion && (
          <div className="archive-floating-relics">
            <svg className="floating-relic floating-relic--book-l" viewBox="0 0 84 48" fill="none">
              <path
                d="M42 14 C30 6 14 8 4 14 V40 C16 34 30 34 42 42 C54 34 68 34 80 40 V14 C70 8 54 6 42 14 Z"
                stroke="#c8963e"
                strokeOpacity="0.26"
                strokeWidth="1.2"
                fill="#1d120b"
                fillOpacity="0.38"
              />
              <line x1="42" y1="14" x2="42" y2="42" stroke="#c8963e" strokeOpacity="0.3" />
            </svg>

            <svg className="floating-relic floating-relic--book-r" viewBox="0 0 84 48" fill="none">
              <path
                d="M42 14 C30 6 14 8 4 14 V40 C16 34 30 34 42 42 C54 34 68 34 80 40 V14 C70 8 54 6 42 14 Z"
                stroke="#c8963e"
                strokeOpacity="0.24"
                strokeWidth="1.2"
                fill="#1d120b"
                fillOpacity="0.35"
              />
              <line x1="42" y1="14" x2="42" y2="42" stroke="#c8963e" strokeOpacity="0.26" />
            </svg>

            <svg className="floating-relic floating-relic--page" viewBox="0 0 42 54" fill="none">
              <path
                d="M6 6 C18 4 28 10 36 6 V46 C26 50 16 44 6 48 Z"
                stroke="#e5bb68"
                strokeOpacity="0.24"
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

        {/* Dual Realistic Flickering Brass Candelabra */}
        <div className="archive-candle archive-candle--left">
          <div className="candle-halo" />
          <div className="candle-flame">
            <span className="candle-flame__outer" />
            <span className="candle-flame__core" />
          </div>
          <div className="candle-wax" />
          <div className="candle-brass-cup" />
        </div>

        <div className="archive-candle archive-candle--right">
          <div className="candle-halo" />
          <div className="candle-flame">
            <span className="candle-flame__outer" />
            <span className="candle-flame__core" />
          </div>
          <div className="candle-wax" />
          <div className="candle-brass-cup" />
        </div>
      </div>

      {/* Moving Candlelight Shadow & Archival Vignette */}
      <div className={`archive-candlelight ${reducedMotion ? 'is-static' : ''}`} />
      <div className="archive-vignette" />

      {/* LAYER 3 (Foreground): Golden Dust Motes + Idle-Deferred Selective 3D Spatial Depth */}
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
