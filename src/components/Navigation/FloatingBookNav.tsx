import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookMarked, BookOpen, Briefcase, Compass, Volume2, VolumeX, X } from 'lucide-react';
import { CHAPTERS } from '../../data/author';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import { ChapterId } from '../../types/portfolio';
import './FloatingBookNav.css';

interface FloatingBookNavProps {
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenToc: () => void;
  onOpenProfessionalView: () => void;
  onCloseBook: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  volume: number;
  onChangeVolume: (v: number) => void;
  reducedMotion: boolean;
}

export const FloatingBookNav: React.FC<FloatingBookNavProps> = ({
  currentChapter,
  onSelectChapter,
  onOpenToc,
  onOpenProfessionalView,
  onCloseBook,
  soundEnabled,
  onToggleSound,
  volume,
  onChangeVolume,
  reducedMotion,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const activeIndex = CHAPTERS.findIndex((c) => c.id === currentChapter);
  const activeMeta = CHAPTERS[activeIndex] || CHAPTERS[0];

  return (
    <div className="floating-nav">
      <AnimatePresence>
        {open && (
          <motion.aside
            className="floating-nav__panel"
            aria-label="Quick Archive Compass"
            initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: ARCHIVE_EASE }}
          >
            <div className="floating-nav__head">
              <span>Archive Compass · Folio {activeMeta.roman}</span>
              <button
                type="button"
                className="floating-nav__close"
                onClick={() => setOpen(false)}
                aria-label="Collapse quick navigation"
              >
                <X size={15} />
              </button>
            </div>

            <nav className="floating-nav__chapters" aria-label="Quick chapter select">
              {CHAPTERS.map((chap) => {
                const isActive = chap.id === currentChapter;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    className={`floating-nav__chap ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      onSelectChapter(chap.id);
                      setOpen(false);
                    }}
                  >
                    <span className="floating-nav__roman">{chap.roman}</span>
                    <span>{chap.title.replace(/^Chapter [IVX]+ — /, '')}</span>
                  </button>
                );
              })}
            </nav>

            <div className="floating-nav__audio">
              <button
                type="button"
                className={`floating-nav__audio-btn ${soundEnabled ? 'is-on' : ''}`}
                onClick={onToggleSound}
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{soundEnabled ? 'Audio On' : 'Audio Off'}</span>
              </button>
              {soundEnabled && (
                <label className="floating-nav__volume">
                  <span className="sr-only">Sound volume</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                  />
                </label>
              )}
            </div>

            <div className="floating-nav__actions">
              <button
                type="button"
                className="floating-nav__action"
                onClick={() => {
                  setOpen(false);
                  onOpenToc();
                }}
              >
                <BookMarked size={14} />
                <span>Index</span>
              </button>
              <button
                type="button"
                className="floating-nav__action"
                onClick={() => {
                  setOpen(false);
                  onOpenProfessionalView();
                }}
              >
                <Briefcase size={14} />
                <span>Recruiter View</span>
              </button>
              <button
                type="button"
                className="floating-nav__action"
                onClick={() => {
                  setOpen(false);
                  onCloseBook();
                }}
              >
                <BookOpen size={14} />
                <span>Close Tome</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`floating-nav__orb ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open quick book navigation compass"
        title="Quick Book Navigation"
      >
        <Compass size={20} className="floating-nav__icon" aria-hidden="true" />
        <span className="floating-nav__orb-roman">{activeMeta.roman}</span>
      </button>
    </div>
  );
};
