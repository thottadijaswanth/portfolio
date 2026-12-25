import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ARCHIVE_EASE, INK_EASE } from './archiveMotion';

interface InkRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  reducedMotion?: boolean;
}

export const InkReveal: React.FC<InkRevealProps> = ({
  children,
  delay = 0,
  className = '',
  reducedMotion = false,
}) => {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: ARCHIVE_EASE }}
    >
      {children}
    </motion.div>
  );
};

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  reducedMotion?: boolean;
  delay?: number;
}

/**
 * Masked word-by-word kinetic typography reveal with subtle tracking settle.
 */
export const KineticHeading: React.FC<KineticHeadingProps> = ({
  text,
  as = 'h1',
  className = '',
  reducedMotion = false,
  delay = 0.04,
}) => {
  const words = text.split(' ');
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
            }}
            aria-hidden="true"
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '105%', opacity: 0, letterSpacing: '0.1em' }}
              animate={{ y: '0%', opacity: 1, letterSpacing: '0.04em' }}
              transition={{
                duration: 0.52,
                delay: delay + idx * 0.055,
                ease: ARCHIVE_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};

interface AnimatedDividerProps {
  className?: string;
  width?: string;
  reducedMotion?: boolean;
}

export const AnimatedEngravedDivider: React.FC<AnimatedDividerProps> = ({
  className = '',
  width = '100%',
  reducedMotion = false,
}) => (
  <svg
    viewBox="0 0 420 24"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{ width, height: '24px' }}
    preserveAspectRatio="xMidYMid meet"
  >
    <motion.line
      x1="180"
      y1="12"
      x2="8"
      y2="12"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.58"
      initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.75, ease: INK_EASE }}
    />
    <motion.line
      x1="240"
      y1="12"
      x2="412"
      y2="12"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.58"
      initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.75, ease: INK_EASE }}
    />
    <motion.line
      x1="172"
      y1="15"
      x2="48"
      y2="15"
      stroke="currentColor"
      strokeWidth="0.6"
      strokeOpacity="0.35"
      initial={reducedMotion ? false : { pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.85, delay: 0.1, ease: INK_EASE }}
    />
    <motion.line
      x1="248"
      y1="15"
      x2="372"
      y2="15"
      stroke="currentColor"
      strokeWidth="0.6"
      strokeOpacity="0.35"
      initial={reducedMotion ? false : { pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.85, delay: 0.1, ease: INK_EASE }}
    />
    <circle cx="192" cy="12" r="2" fill="currentColor" fillOpacity="0.65" />
    <circle cx="228" cy="12" r="2" fill="currentColor" fillOpacity="0.65" />
    <motion.path
      d="M210 2 L213 9 L220 12 L213 15 L210 22 L207 15 L200 12 L207 9 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.22"
      initial={reducedMotion ? false : { scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.45, ease: ARCHIVE_EASE }}
      style={{ transformOrigin: '210px 12px' }}
    />
    <circle cx="210" cy="12" r="1.8" fill="currentColor" />
  </svg>
);

export const AnimatedFiligreeCorner: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  reducedMotion?: boolean;
}> = ({ position, className = '', reducedMotion = false }) => {
  const transforms = {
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
      <motion.path
        d="M4 58 L4 14 C4 8 8 4 14 4 L58 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.85, ease: INK_EASE }}
      />
      <motion.path
        d="M9 48 L9 17 C9 12.5 12.5 9 17 9 L48 9"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.65"
        initial={reducedMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.12, ease: INK_EASE }}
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
    </svg>
  );
};

interface ParchmentPlateProps {
  children: React.ReactNode;
  className?: string;
  reducedMotion?: boolean;
  maxTilt?: number;
}

/**
 * Subtle pointer-reactive depth card for portraits, featured honors, and portals.
 * Writes CSS variables via requestAnimationFrame to eliminate React state updates on pointer move.
 */
export const ParchmentPlate: React.FC<ParchmentPlateProps> = ({
  children,
  className = '',
  reducedMotion = false,
  maxTilt = 4,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      const ry = (px - 0.5) * maxTilt * 2;
      const rx = (0.5 - py) * maxTilt * 2;

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        el.classList.add('is-tilting');
        el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--glint-x', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--glint-y', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--glint-opacity', '1');
      });
    },
    [maxTilt, reducedMotion],
  );

  const handleLeave = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--glint-opacity', '0');
  }, []);

  return (
    <div
      ref={ref}
      className={reducedMotion ? className : `parchment-plate-tilt ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
};
