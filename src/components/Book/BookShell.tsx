import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookMarked,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Home,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AUTHOR_PROFILE, CHAPTERS } from '../../data/author';
import { NarrationState } from '../../hooks/useArchiveAudio';
import { ARCHIVE_EASE, PAGE_TURN_TRANSITION } from '../../motion/archiveMotion';
import { AnimatedFiligreeCorner } from '../../motion/MotionPrimitives';
import { ChapterId } from '../../types/portfolio';
import './BookShell.css';

interface BookShellProps {
  currentChapter: ChapterId;
  direction: 1 | -1;
  isClosingBook: boolean;
  onSelectChapter: (chapter: ChapterId) => void;
  onBackToEntrance: () => void;
  onCloseBook: () => void;
  onOpenToc: () => void;
  onOpenProfessionalView: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  volume: number;
  onChangeVolume: (v: number) => void;
  narrationState: NarrationState;
  speechSupported: boolean;
  onSpeakChapterWhisper: (text: string) => void;
  onPauseOrResumeNarration: () => void;
  onStopNarration: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  isModalOpen: boolean;
  children: React.ReactNode;
}

export const BookShell: React.FC<BookShellProps> = ({
  currentChapter,
  direction,
  isClosingBook,
  onSelectChapter,
  onBackToEntrance,
  onCloseBook,
  onOpenToc,
  onOpenProfessionalView,
  soundEnabled,
  onToggleSound,
  volume,
  onChangeVolume,
  narrationState,
  speechSupported,
  onSpeakChapterWhisper,
  onPauseOrResumeNarration,
  onStopNarration,
  reducedMotion,
  onToggleReducedMotion,
  isModalOpen,
  children,
}) => {
  const currentIndex = CHAPTERS.findIndex((c) => c.id === currentChapter);
  const activeMeta = CHAPTERS[currentIndex] || CHAPTERS[0];
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen || isClosingBook) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowRight' && nextChapter) {
        onSelectChapter(nextChapter.id);
      } else if (e.key === 'ArrowLeft' && prevChapter) {
        onSelectChapter(prevChapter.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, isClosingBook, nextChapter, prevChapter, onSelectChapter]);

  const getChapterVariants = (chapId: ChapterId) => {
    if (reducedMotion) {
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
    }

    switch (chapId) {
      case 'author':
        return {
          initial: (dir: number) => ({
            opacity: 0,
            y: dir > 0 ? 22 : -22,
            scale: 0.98,
            clipPath: 'inset(6% 0% 6% 0%)',
          }),
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
          },
          exit: (dir: number) => ({
            opacity: 0,
            x: dir > 0 ? -48 : 48,
            rotateY: dir > 0 ? -14 : 14,
          }),
        };
      case 'spellbook':
        return {
          initial: (dir: number) => ({
            opacity: 0,
            rotateY: dir > 0 ? 26 : -26,
            x: dir > 0 ? 64 : -64,
            scale: 0.97,
            transformOrigin: dir > 0 ? 'left center' : 'right center',
          }),
          animate: {
            opacity: 1,
            rotateY: 0,
            x: 0,
            scale: 1,
            transformOrigin: 'center center',
          },
          exit: (dir: number) => ({
            opacity: 0,
            rotateY: dir > 0 ? -24 : 24,
            x: dir > 0 ? -60 : 60,
            transformOrigin: dir > 0 ? 'left center' : 'right center',
          }),
        };
      case 'worlds':
        return {
          initial: {
            opacity: 0,
            scale: 0.93,
            y: 18,
          },
          animate: {
            opacity: 1,
            scale: 1,
            y: 0,
          },
          exit: {
            opacity: 0,
            scale: 1.03,
          },
        };
      case 'milestones':
        return {
          initial: (dir: number) => ({
            opacity: 0,
            x: dir > 0 ? 78 : -78,
            scale: 0.985,
          }),
          animate: {
            opacity: 1,
            x: 0,
            scale: 1,
          },
          exit: (dir: number) => ({
            opacity: 0,
            x: dir > 0 ? -78 : 78,
          }),
        };
      case 'unwritten':
        return {
          initial: {
            opacity: 0,
            y: 14,
            scale: 0.985,
          },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
          },
          exit: {
            opacity: 0,
            scale: 0.97,
          },
        };
    }
  };

  const pageVariants = getChapterVariants(activeMeta.id);

  return (
    <div className="book-shell-wrapper">
      {/* Persistent Top Archive Utility Bar */}
      <header className="archive-topbar" aria-label="Archive controls">
        <div className="archive-topbar__left">
          <button
            type="button"
            className="topbar-btn"
            onClick={onBackToEntrance}
            title="Return to Archive Entrance"
          >
            <Home size={15} aria-hidden="true" />
            <span className="topbar-btn__label">Entrance</span>
          </button>
          <button
            type="button"
            className="topbar-btn topbar-btn--gold"
            onClick={onOpenToc}
          >
            <BookMarked size={15} aria-hidden="true" />
            <span>Contents</span>
          </button>
        </div>

        <div className="archive-topbar__brand" aria-hidden="true">
          <span>{AUTHOR_PROFILE.bookTitle}</span>
        </div>

        <div className="archive-topbar__right">
          <button
            type="button"
            className="topbar-btn"
            onClick={onOpenProfessionalView}
            title="Switch to Quick Professional View"
          >
            <Briefcase size={15} aria-hidden="true" />
            <span className="topbar-btn__label">Professional View</span>
          </button>

          <div className="topbar-audio-group">
            <button
              type="button"
              className={`topbar-btn ${soundEnabled ? 'is-active' : ''}`}
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Mute archive ambience & page audio' : 'Enable archive ambience & page audio'}
            >
              {soundEnabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
              <span className="topbar-btn__label">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
            {soundEnabled && (
              <label className="topbar-volume-control" title="Adjust Archive Sound Volume">
                <span className="sr-only">Volume</span>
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

          <button
            type="button"
            className={`topbar-btn ${reducedMotion ? 'is-active' : ''}`}
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            title="Toggle simplified motion for performance or comfort"
          >
            <Sparkles size={15} aria-hidden="true" />
            <span className="topbar-btn__label">{reducedMotion ? 'Calm Motion' : 'Full Motion'}</span>
          </button>
        </div>
      </header>

      {/* Main Dimensional Book */}
      <main className="book-desk">
        <motion.div
          className={`book-binding ${isClosingBook ? 'is-closing' : ''}`}
          animate={
            isClosingBook
              ? { scale: 0.88, rotateX: 8, opacity: 0.25 }
              : { scale: 1, rotateX: 0, opacity: 1 }
          }
          transition={{ duration: 0.72, ease: ARCHIVE_EASE }}
        >
          {/* Animated Chapter Ribbon Bookmarks */}
          <nav className="book-bookmarks" aria-label="Chapter bookmarks">
            {CHAPTERS.map((chap) => {
              const active = chap.id === currentChapter;
              return (
                <button
                  key={chap.id}
                  type="button"
                  className={`bookmark-tab ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectChapter(chap.id)}
                  aria-current={active ? 'page' : undefined}
                  aria-label={chap.title}
                  title={chap.title}
                >
                  {active && (
                    <motion.span
                      layoutId="active-bookmark-ribbon"
                      className="bookmark-tab__pill-bg"
                      transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: ARCHIVE_EASE }}
                    />
                  )}
                  <span className="bookmark-tab__roman">{chap.roman}</span>
                  <span className="bookmark-tab__name">
                    {chap.title.replace(/^Chapter [IVX]+ — /, '')}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Parchment Tome Container */}
          <div className="book-pages-stage">
            <div className="book-spine-shadow" aria-hidden="true" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={activeMeta.id}
                custom={direction}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={reducedMotion ? { duration: 0.14 } : PAGE_TURN_TRANSITION}
                className="book-folio parchment-surface"
                aria-label={activeMeta.title}
              >
                {/* Opposing Mid-layer Watermark & Page-Curl Shadow Sweep */}
                {!reducedMotion && (
                  <>
                    <motion.div
                      className="folio-turn-glint"
                      aria-hidden="true"
                      initial={{ opacity: 0.45, x: direction > 0 ? '52%' : '-52%' }}
                      animate={{ opacity: 0, x: '0%' }}
                      transition={{ duration: 0.62, ease: ARCHIVE_EASE }}
                    />
                    <motion.div
                      className="folio-opposing-watermark"
                      aria-hidden="true"
                      initial={{ x: direction > 0 ? -28 : 28, opacity: 0 }}
                      animate={{ x: 0, opacity: 0.055 }}
                      transition={{ duration: 0.72, ease: ARCHIVE_EASE }}
                    />
                  </>
                )}

                <AnimatedFiligreeCorner
                  position="top-left"
                  className="folio-corner folio-corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="top-right"
                  className="folio-corner folio-corner--tr"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-left"
                  className="folio-corner folio-corner--bl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="folio-corner folio-corner--br"
                  reducedMotion={reducedMotion}
                />

                {/* Running Folio Header */}
                <div className="folio-running-header">
                  <span className="folio-running-header__label">{activeMeta.folioLabel}</span>
                  <span className="folio-running-header__progress">
                    Chapter {activeMeta.roman} of V
                  </span>
                </div>

                {/* Archivist Whisper & Optional Narration Bar */}
                <aside className="archivist-whisper" aria-label="Archivist note">
                  <p className="archivist-whisper__text">
                    <span className="archivist-whisper__tag">The Archivist: </span>
                    “{activeMeta.archivistWhisper}”
                  </p>
                  {speechSupported && (
                    <div className="archivist-whisper__controls">
                      {narrationState === 'idle' ? (
                        <button
                          type="button"
                          className="whisper-audio-btn"
                          onClick={() => onSpeakChapterWhisper(activeMeta.archivistWhisper)}
                          aria-label="Narrate Archivist note"
                        >
                          <Play size={13} aria-hidden="true" />
                          <span>Narrate</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="whisper-audio-btn"
                            onClick={onPauseOrResumeNarration}
                            aria-label={narrationState === 'speaking' ? 'Pause narration' : 'Resume narration'}
                          >
                            {narrationState === 'speaking' ? (
                              <Pause size={13} aria-hidden="true" />
                            ) : (
                              <Play size={13} aria-hidden="true" />
                            )}
                            <span>{narrationState === 'speaking' ? 'Pause' : 'Resume'}</span>
                          </button>
                          <button
                            type="button"
                            className="whisper-audio-btn"
                            onClick={onStopNarration}
                            aria-label="Stop narration"
                          >
                            <Square size={12} aria-hidden="true" />
                            <span>Stop</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </aside>

                {/* Active Chapter Content */}
                <div className="folio-content">{children}</div>

                {/* Page Turn Footer Navigation */}
                <footer className="folio-footer" aria-label="Chapter pagination">
                  <div className="folio-footer__slot">
                    {prevChapter ? (
                      <button
                        type="button"
                        className="folio-turn-btn"
                        onClick={() => onSelectChapter(prevChapter.id)}
                      >
                        <ChevronLeft size={18} aria-hidden="true" />
                        <span>
                          <small>Previous</small>
                          <strong>{prevChapter.title.replace(/^Chapter [IVX]+ — /, '')}</strong>
                        </span>
                      </button>
                    ) : (
                      <span className="folio-edge-note">Opening Leaf</span>
                    )}
                  </div>

                  <div className="folio-progress-pips" aria-label={`Chapter ${currentIndex + 1} of ${CHAPTERS.length}`}>
                    {CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        className={`folio-pip ${idx === currentIndex ? 'is-active' : ''}`}
                        onClick={() => onSelectChapter(chap.id)}
                        aria-label={`Jump to ${chap.title}`}
                        title={chap.title}
                      />
                    ))}
                  </div>

                  <div className="folio-footer__slot folio-footer__slot--right">
                    {nextChapter ? (
                      <button
                        type="button"
                        className="folio-turn-btn folio-turn-btn--next"
                        onClick={() => onSelectChapter(nextChapter.id)}
                      >
                        <span>
                          <small>Next Chapter</small>
                          <strong>{nextChapter.title.replace(/^Chapter [IVX]+ — /, '')}</strong>
                        </span>
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="folio-turn-btn"
                        onClick={onCloseBook}
                      >
                        <span>
                          <small>Finis</small>
                          <strong>Close the Tome</strong>
                        </span>
                      </button>
                    )}
                  </div>
                </footer>
              </motion.article>
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
