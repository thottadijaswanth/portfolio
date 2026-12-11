import React from 'react';
import './ArchiveAtmosphere.css';

interface ArchiveAtmosphereProps {
  reducedMotion: boolean;
}

const DUST_PARTICLES = [
  { left: '12%', top: '24%', delay: '0s', duration: '14s', size: 3 },
  { left: '22%', top: '68%', delay: '2.4s', duration: '17s', size: 2 },
  { left: '34%', top: '18%', delay: '4.1s', duration: '15s', size: 3 },
  { left: '46%', top: '76%', delay: '1.2s', duration: '19s', size: 2 },
  { left: '58%', top: '28%', delay: '3.5s', duration: '16s', size: 3 },
  { left: '68%', top: '62%', delay: '0.8s', duration: '18s', size: 2 },
  { left: '79%', top: '22%', delay: '5.2s', duration: '15s', size: 3 },
  { left: '88%', top: '54%', delay: '2.9s', duration: '20s', size: 2 },
  { left: '16%', top: '46%', delay: '6.0s', duration: '16s', size: 2 },
  { left: '74%', top: '80%', delay: '4.7s', duration: '17s', size: 3 },
  { left: '52%', top: '14%', delay: '1.9s', duration: '14s', size: 2 },
  { left: '30%', top: '84%', delay: '3.2s', duration: '18s', size: 2 },
];

export const ArchiveAtmosphere: React.FC<ArchiveAtmosphereProps> = ({ reducedMotion }) => {
  return (
    <div className="archive-atmosphere" aria-hidden="true">
      {/* Subtle Gothic Architectural Arches */}
      <svg
        className="archive-architecture"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#c8963e" strokeOpacity="0.1" strokeWidth="1.2">
          <path d="M120 900 V320 C120 170 230 70 340 50 C450 70 560 170 560 320 V900" />
          <path d="M500 900 V250 C500 110 610 25 720 10 C830 25 940 110 940 250 V900" />
          <path d="M880 900 V320 C880 170 990 70 1100 50 C1210 70 1320 170 1320 320 V900" />
          <circle cx="720" cy="215" r="88" strokeDasharray="4 6" />
          <circle cx="720" cy="215" r="62" />
          <line x1="60" y1="680" x2="1380" y2="680" strokeOpacity="0.07" />
        </g>
      </svg>

      {/* Candlelight Warmth */}
      <div className={`archive-candlelight ${reducedMotion ? 'is-static' : ''}`} />
      <div className="archive-vignette" />

      {/* Floating Dust Motes (desktop & motion-allowed only) */}
      {!reducedMotion && (
        <div className="archive-dust-layer">
          {DUST_PARTICLES.map((mote, index) => (
            <span
              key={index}
              className="archive-dust-mote"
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
      )}
    </div>
  );
};
