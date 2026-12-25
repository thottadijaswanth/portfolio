import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const JOURNAL_ENTRIES = [
  {
    date: 'Daily Reflection · Entry I',
    text: 'Take a quiet moment for yourself. Every reflection stays encrypted in your private vault and synced to your personal Google Drive.',
  },
  {
    date: 'Sanctuary Sync · Release v2.0.0',
    text: 'Calendar navigation, encrypted local backup export, and Windows & Android continuity keep every personal memory safe without third-party servers.',
  },
];

export const MemoirScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [entryIdx, setEntryIdx] = useState(0);
  const activeEntry = JOURNAL_ENTRIES[entryIdx];
  const [inkText, setInkText] = useState(reducedMotion ? activeEntry.text : '');

  useEffect(() => {
    if (reducedMotion) {
      setInkText(activeEntry.text);
      return;
    }

    setInkText('');
    ensureGsapPlugins();

    let timer = 0;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mem-diary-spread',
        { rotateX: 12, scale: 0.94, opacity: 0.5 },
        { rotateX: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.mem-vault-dial',
        { rotate: -75 },
        { rotate: 0, duration: 0.85, ease: 'power2.out', delay: 0.15 },
      );
    }, rootRef);

    let idx = 0;
    const typeStep = () => {
      idx += 2;
      setInkText(activeEntry.text.slice(0, idx));
      if (idx < activeEntry.text.length) {
        timer = window.setTimeout(typeStep, 26);
      }
    };
    timer = window.setTimeout(typeStep, 280);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [activeEntry.text, reducedMotion, replayToken]);

  return (
    <div ref={rootRef}>
      <div className="env-inline-tabs" role="tablist" aria-label="Memoir journal pages">
        {JOURNAL_ENTRIES.map((entry, idx) => (
          <button
            key={entry.date}
            type="button"
            role="tab"
            aria-selected={idx === entryIdx}
            className={`env-inline-tab ${idx === entryIdx ? 'is-active' : ''}`}
            onClick={() => setEntryIdx(idx)}
          >
            Page {idx + 1}
          </button>
        ))}
      </div>

      <div className="mem-scene" aria-label="Memoir private diary vault animation">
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
            <span className="mem-date">{activeEntry.date}</span>
            <p className="mem-handwriting">
              “{inkText}”
              {!reducedMotion && inkText.length < activeEntry.text.length && (
                <span className="cx-cursor" aria-hidden="true" />
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
