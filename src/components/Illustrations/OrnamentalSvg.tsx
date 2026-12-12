import React from 'react';

interface CornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const FiligreeCorner: React.FC<CornerProps> = ({ position, className = '' }) => {
  const transforms: Record<CornerProps['position'], string> = {
    'top-left': 'scale(1, 1)',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M4 58 L4 14 C4 8 8 4 14 4 L58 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9 48 L9 17 C9 12.5 12.5 9 17 9 L48 9"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.65"
      />
      <path
        d="M14 14 C18 22 24 22 26 17 C28 13 22 10 19 14"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M14 14 C22 18 22 24 17 26 C13 28 10 22 14 19"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="11" cy="11" r="2.2" fill="currentColor" />
      <path d="M36 4 L39 7 L36 10 L33 7 Z" fill="currentColor" fillOpacity="0.75" />
      <path d="M4 36 L7 39 L10 36 L7 33 Z" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
};

export const EngravedDivider: React.FC<{ className?: string; width?: string }> = ({
  className = '',
  width = '100%',
}) => (
  <svg
    viewBox="0 0 420 24"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{ width, height: '24px' }}
    preserveAspectRatio="xMidYMid meet"
  >
    <line x1="8" y1="12" x2="180" y2="12" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
    <line x1="240" y1="12" x2="412" y2="12" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
    <line x1="48" y1="15" x2="172" y2="15" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.35" />
    <line x1="248" y1="15" x2="372" y2="15" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.35" />
    <circle cx="192" cy="12" r="2" fill="currentColor" fillOpacity="0.65" />
    <circle cx="228" cy="12" r="2" fill="currentColor" fillOpacity="0.65" />
    <path
      d="M210 2 L213 9 L220 12 L213 15 L210 22 L207 15 L200 12 L207 9 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.22"
    />
    <circle cx="210" cy="12" r="1.8" fill="currentColor" />
  </svg>
);

export const AstrolabeSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 180" fill="none" aria-hidden="true" className={className}>
    <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
    <circle
      cx="90"
      cy="90"
      r="74"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeDasharray="3 4"
      strokeOpacity="0.6"
    />
    <circle cx="90" cy="90" r="56" stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.7" />
    <path
      d="M90 6 L94 84 L174 90 L94 96 L90 174 L86 96 L6 90 L86 84 Z"
      stroke="currentColor"
      strokeWidth="0.9"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M90 34 L96 84 L146 90 L96 96 L90 146 L84 96 L34 90 L84 84 Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <circle cx="90" cy="90" r="10" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="90" cy="90" r="3.5" fill="currentColor" />
    {/* Cardinal 4-point stars */}
    <path d="M90 14 L92 22 L100 24 L92 26 L90 34 L88 26 L80 24 L88 22 Z" fill="currentColor" />
    <path d="M156 80 L158 88 L166 90 L158 92 L156 100 L154 92 L146 90 L154 88 Z" fill="currentColor" />
    <path d="M24 80 L26 88 L34 90 L26 92 L24 100 L22 92 L14 90 L22 88 Z" fill="currentColor" />
  </svg>
);

export const SkillSigil: React.FC<{
  sigil: 'quill' | 'compass' | 'astrolabe' | 'anvil';
  className?: string;
}> = ({ sigil, className = '' }) => {
  switch (sigil) {
    case 'quill':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
          <path
            d="M35 10 C27 11 19 18 15 28 L12 36 L20 33 C30 29 37 21 35 10 Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M12 36 L29 17" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M10 38 H20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="24" cy="14" r="3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M22 17 L14 36 M26 17 L34 36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M15 28 C20 31 28 31 33 28" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2" />
          <path d="M24 9 V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'astrolabe':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" stroke="currentColor" strokeWidth="1" transform="rotate(-25 24 24)" />
          <path d="M24 8 L26 22 L40 24 L26 26 L24 40 L22 26 L8 24 L22 22 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="24" cy="24" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'anvil':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
          <path
            d="M12 20 H34 L31 26 H28 L30 34 H16 L18 26 H14 C11 26 10 22 12 20 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M24 11 L25.5 14.5 L29 16 L25.5 17.5 L24 21 L22.5 17.5 L19 16 L22.5 14.5 Z" fill="currentColor" />
        </svg>
      );
  }
};

export const PortalArchway: React.FC<{
  motif: 'crystal' | 'scroll' | 'vault' | 'forge' | 'prism' | 'constellation';
  className?: string;
}> = ({ motif, className = '' }) => {
  return (
    <svg viewBox="0 0 180 210" fill="none" aria-hidden="true" className={className}>
      {/* Outer Gothic Arch */}
      <path
        d="M22 198 V88 C22 46 56 18 90 14 C124 18 158 46 158 88 V198"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M32 198 V92 C32 56 60 30 90 26 C120 30 148 56 148 92 V198"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeDasharray="3 3"
      />
      {/* Keystone star */}
      <path
        d="M90 4 L93 12 L101 15 L93 18 L90 26 L87 18 L79 15 L87 12 Z"
        fill="currentColor"
      />
      {/* Base threshold */}
      <line x1="12" y1="198" x2="168" y2="198" stroke="currentColor" strokeWidth="1.8" />
      <line x1="24" y1="203" x2="156" y2="203" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />

      {/* Center Engraved Portal Motif */}
      {motif === 'crystal' && (
        <g className="portal-motif portal-motif--crystal">
          <circle cx="90" cy="112" r="42" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" strokeDasharray="4 4" className="portal-spin-slow" />
          <circle cx="90" cy="112" r="32" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
          <path
            d="M90 66 L114 96 L104 148 L76 148 L66 96 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M90 66 V148 M66 96 H114 M76 148 L90 96 L104 148" stroke="currentColor" strokeWidth="0.9" />
        </g>
      )}
      {motif === 'scroll' && (
        <g className="portal-motif portal-motif--scroll">
          <circle cx="90" cy="112" r="40" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.42" strokeDasharray="2 5" className="portal-spin-reverse" />
          <rect
            x="64"
            y="78"
            width="52"
            height="68"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <line x1="74" y1="94" x2="106" y2="94" stroke="currentColor" strokeWidth="1.2" />
          <line x1="74" y1="106" x2="106" y2="106" stroke="currentColor" strokeWidth="1.2" />
          <line x1="74" y1="118" x2="98" y2="118" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="102" cy="132" r="6.5" stroke="currentColor" strokeWidth="1.2" fill="#7c231c" fillOpacity="0.7" />
        </g>
      )}
      {motif === 'vault' && (
        <g className="portal-motif portal-motif--vault">
          <circle cx="90" cy="112" r="40" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 3" className="portal-spin-slow" />
          <circle cx="90" cy="112" r="32" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.12" />
          <circle cx="90" cy="112" r="22" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="portal-spin-reverse" />
          <path
            d="M90 95 C96 95 100 100 100 106 C100 111 96 115 92 116 L94 130 H86 L88 116 C84 115 80 111 80 106 C80 100 84 95 90 95 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.28"
          />
        </g>
      )}
      {motif === 'forge' && (
        <g className="portal-motif portal-motif--forge">
          <circle cx="90" cy="112" r="39" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" strokeDasharray="8 4" className="portal-spin-slow" />
          <path
            d="M66 94 L54 112 L66 130 M114 94 L126 112 L114 130 M96 86 L84 138"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="70" r="2.2" fill="currentColor" />
          <circle cx="90" cy="154" r="2.2" fill="currentColor" />
        </g>
      )}
      {motif === 'prism' && (
        <g className="portal-motif portal-motif--prism">
          <circle cx="90" cy="112" r="39" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" className="portal-spin-reverse" strokeDasharray="3 5" />
          <path
            d="M90 72 L124 136 H56 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M90 72 L98 136 M48 114 L74 106 M108 106 L134 118 M104 114 L132 132" stroke="currentColor" strokeWidth="1" />
        </g>
      )}
      {motif === 'constellation' && (
        <g className="portal-motif portal-motif--constellation">
          <circle cx="90" cy="112" r="41" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.42" strokeDasharray="4 4" className="portal-spin-slow" />
          <rect x="60" y="82" width="60" height="60" rx="4" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="80" y1="82" x2="80" y2="142" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.28" />
          <line x1="100" y1="82" x2="100" y2="142" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.28" />
          <line x1="60" y1="102" x2="120" y2="102" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.28" />
          <line x1="60" y1="122" x2="120" y2="122" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.28" />
          {/* Non-intersecting orthogonal paths */}
          <path d="M70 92 H110 V112" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 112 V132 H110" stroke="#e5bb68" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="92" r="4.5" fill="currentColor" />
          <circle cx="110" cy="112" r="4.5" fill="currentColor" />
          <circle cx="70" cy="112" r="4.5" fill="#7c231c" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="110" cy="132" r="4.5" fill="#7c231c" stroke="currentColor" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
};

export const WaxSealBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'TJ',
  className = '',
}) => (
  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
    <path
      d="M40 5 C47 5 52 9 58 10 C64 11 69 17 70 23 C71 29 75 34 75 40 C75 46 71 51 70 57 C69 63 63 68 57 70 C51 71 46 75 40 75 C34 75 29 71 23 70 C17 69 12 63 10 57 C9 51 5 46 5 40 C5 34 9 29 10 23 C11 17 17 12 23 10 C29 9 34 5 40 5 Z"
      fill="#7c231c"
      stroke="#e5bb68"
      strokeWidth="1.2"
    />
    <circle cx="40" cy="40" r="24" stroke="#e5bb68" strokeWidth="0.9" strokeOpacity="0.7" strokeDasharray="2 2" />
    <circle cx="40" cy="40" r="20" stroke="#47110d" strokeWidth="1.4" />
    <text
      x="40"
      y="45"
      textAnchor="middle"
      fill="#f5e6c4"
      fontFamily="Cinzel, Georgia, serif"
      fontSize="16"
      fontWeight="700"
      letterSpacing="2"
    >
      {label}
    </text>
  </svg>
);

export const GitHubGlyph: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedInGlyph: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
