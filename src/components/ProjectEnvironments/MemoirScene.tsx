import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const DIARY_TEXT =
  'Take a quiet moment for yourself. Every reflection stays encrypted in your private vault and synced to your personal Google Drive.';

export const MemoirScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inkText, setInkText] = useState(reducedMotion ? DIARY_TEXT : '');

  useEffect(() => {
    if (reducedMotion) {
      setInkText(DIARY_TEXT);
      return;
    }

    setInkText('');
    ensureGsapPlugins();

    let timer = 0;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mem-diary-spread',
        { rotateX: 16, scale: 0.92, opacity: 0 },
        { rotateX: 0, scale: 1, opacity: 1, duration: 0.78, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.mem-vault-dial',
        { rotate: -90 },
        { rotate: 0, duration: 1.0, ease: 'power2.out', delay: 0.25 },
      );
    }, rootRef);

    let idx = 0;
    const typeStep = () => {
      idx += 2;
      setInkText(DIARY_TEXT.slice(0, idx));
      if (idx < DIARY_TEXT.length) {
        timer = window.setTimeout(typeStep, 30);
      }
    };
    timer = window.setTimeout(typeStep, 450);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [reducedMotion, replayToken]);

  return (
    <div ref={rootRef} className="mem-scene" aria-label="Memoir private diary vault animation">
      <div className="mem-diary-spread">
        <div className="mem-page mem-page--left">
          <svg viewBox="0 0 64 64" fill="none" className="mem-vault-dial" aria-hidden="true">
            <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="32" cy="32" r="15" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M32 23a5 5 0 0 1 3 9l1 9h-8l1-9a5 5 0 0 1 3-9Z" fill="currentColor" />
          </svg>
          <span className="mem-date">Vault Unlocked · v2.0.0</span>
        </div>

        <div className="mem-spine" aria-hidden="true" />

        <div className="mem-page mem-page--right">
          <span className="mem-date">Daily Reflection · Private Entry</span>
          <p className="mem-handwriting">
            “{inkText}”
            {!reducedMotion && inkText.length < DIARY_TEXT.length && (
              <span className="cx-cursor" aria-hidden="true" />
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
