import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, SkipForward, Volume2 } from 'lucide-react';
import { ARCHIVIST_INTRO_LINES, AUTHOR_PROFILE } from '../../data/author';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
} from '../../motion/MotionPrimitives';
import { AstrolabeSeal } from '../Illustrations/OrnamentalSvg';
import './ArchiveEntrance.css';

interface ArchiveEntranceProps {
  onCompleteEntrance: () => void;
  onSkipIntro: () => void;
  onQuickProfessionalView: () => void;
  onDoorsOpenSound: () => void;
  onBookOpenSound: () => void;
  onSpeakIntro: (text: string) => void;
  speechSupported: boolean;
  reducedMotion: boolean;
}

type EntrancePhase = 'approach' | 'doors-open' | 'book-focus' | 'book-opening';

export const ArchiveEntrance: React.FC<ArchiveEntranceProps> = ({
  onCompleteEntrance,
  onSkipIntro,
  onQuickProfessionalView,
  onDoorsOpenSound,
  onBookOpenSound,
  onSpeakIntro,
  speechSupported,
  reducedMotion,
}) => {
  const [phase, setPhase] = useState<EntrancePhase>(reducedMotion ? 'book-focus' : 'approach');

  useEffect(() => {
    if (reducedMotion) return;

    const t1 = window.setTimeout(() => {
      setPhase('doors-open');
      onDoorsOpenSound();
    }, 950);

    const t2 = window.setTimeout(() => {
      setPhase('book-focus');
    }, 2150);

    const t3 = window.setTimeout(() => {
      setPhase('book-opening');
      onBookOpenSound();
    }, 3650);

    const t4 = window.setTimeout(() => {
      onCompleteEntrance();
    }, 5150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onBookOpenSound, onCompleteEntrance, onDoorsOpenSound, reducedMotion]);

  const handleEnterNow = () => {
    if (phase === 'book-opening') {
      onCompleteEntrance();
      return;
    }
    setPhase('book-opening');
    onBookOpenSound();
    window.setTimeout(() => {
      onCompleteEntrance();
    }, reducedMotion ? 80 : 950);
  };

  const doorsOpened = phase === 'doors-open' || phase === 'book-focus' || phase === 'book-opening';
  const showBookFocal = phase === 'book-focus' || phase === 'book-opening';

  return (
    <div className={`archive-entrance archive-entrance--${phase}`}>
      {/* Unobtrusive Top-Right Utility Controls */}
      <div className="archive-entrance__top-actions">
        <button
          type="button"
          className="archive-ghost-btn"
          onClick={onQuickProfessionalView}
        >
          <Briefcase size={14} aria-hidden="true" />
          <span>Professional View</span>
        </button>
        <button
          type="button"
          className="archive-ghost-btn archive-ghost-btn--skip"
          onClick={onSkipIntro}
        >
          <SkipForward size={14} aria-hidden="true" />
          <span>Skip Intro</span>
        </button>
      </div>

      {/* The Archivist Whisper Banner */}
      <div className="entrance-archivist-banner">
        <div className="entrance-archivist-banner__top">
          <span className="entrance-archivist-banner__speaker">The Archivist</span>
          {speechSupported && (
            <button
              type="button"
              className="entrance-archivist-banner__listen"
              onClick={() => onSpeakIntro(ARCHIVIST_INTRO_LINES.slice(0, 3).join(' '))}
              title="Listen to The Archivist"
            >
              <Volume2 size={13} aria-hidden="true" />
              <span>Narrate</span>
            </button>
          )}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={showBookFocal ? 'book' : 'door'}
            className="entrance-archivist-banner__line"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: ARCHIVE_EASE }}
          >
            {!showBookFocal
              ? `“${ARCHIVIST_INTRO_LINES[0]} ${ARCHIVIST_INTRO_LINES[1]}”`
              : `“${ARCHIVIST_INTRO_LINES[2]}”`}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Unified Cinematic Stage: Archive Doors -> Illuminated Tome -> Book Cover Opening */}
      <div className="cinematic-stage">
        {/* Gothic Twin Doors */}
        <motion.div
          className={`archive-sanctum-doors ${doorsOpened ? 'is-open' : ''}`}
          animate={
            reducedMotion
              ? undefined
              : {
                  scale: doorsOpened ? 1.18 : 1,
                  opacity: showBookFocal ? 0.16 : 1,
                }
          }
          transition={{ duration: 1.05, ease: ARCHIVE_EASE }}
          aria-hidden="true"
        >
          <div className="sanctum-arch-frame">
            <div className="sanctum-door sanctum-door--left">
              <div className="sanctum-door__panel" />
              <div className="sanctum-door__ring" />
            </div>
            <div className="sanctum-door sanctum-door--right">
              <div className="sanctum-door__panel" />
              <div className="sanctum-door__ring" />
            </div>
          </div>
        </motion.div>

        {/* Central Mysterious Book (rises as focal point and opens its cover) */}
        <motion.div
          className={`tome-focal ${showBookFocal ? 'is-visible' : ''} ${
            phase === 'book-opening' ? 'is-opening' : ''
          }`}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.84, y: 26 }}
          animate={
            showBookFocal
              ? { opacity: 1, scale: phase === 'book-opening' ? 1.05 : 1, y: 0 }
              : { opacity: 0, scale: 0.84, y: 26 }
          }
          transition={{ duration: 0.85, ease: ARCHIVE_EASE }}
        >
          <button
            type="button"
            className="tome-interactive-trigger"
            onClick={handleEnterNow}
            aria-label={`Open ${AUTHOR_PROFILE.bookTitle} and enter the archive`}
          >
            <div className="tome-3d-shell">
              {/* Revealed Inner Parchment Leaf beneath Cover */}
              <div className="tome-inner-leaf parchment-surface">
                <AnimatedFiligreeCorner
                  position="top-left"
                  className="tome-leaf-corner tome-leaf-corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="tome-leaf-corner tome-leaf-corner--br"
                  reducedMotion={reducedMotion}
                />
                <p className="tome-inner-leaf__kicker">{AUTHOR_PROFILE.archiveTitle}</p>
                <h2 className="tome-inner-leaf__title manuscript-display">
                  {AUTHOR_PROFILE.bookTitle}
                </h2>
                <AnimatedEngravedDivider width="190px" reducedMotion={reducedMotion} />
                <p className="tome-inner-leaf__inscription">
                  “{AUTHOR_PROFILE.coverInscription}”
                </p>
                <p className="tome-inner-leaf__author">{AUTHOR_PROFILE.name}</p>
                <span className="tome-inner-leaf__cta">Opening Chronicle…</span>
              </div>

              {/* Front Leather Cover (swings open smoothly in 3D) */}
              <div className="tome-front-cover">
                <div className="tome-spine" />
                <AnimatedFiligreeCorner
                  position="top-left"
                  className="closed-tome__corner closed-tome__corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="top-right"
                  className="closed-tome__corner closed-tome__corner--tr"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-left"
                  className="closed-tome__corner closed-tome__corner--bl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="closed-tome__corner closed-tome__corner--br"
                  reducedMotion={reducedMotion}
                />

                <p className="closed-tome__kicker">{AUTHOR_PROFILE.archiveTitle}</p>
                <AstrolabeSeal className="closed-tome__seal" />
                <h1 className="closed-tome__title manuscript-display">
                  {AUTHOR_PROFILE.bookTitle}
                </h1>
                <AnimatedEngravedDivider
                  className="closed-tome__divider"
                  width="200px"
                  reducedMotion={reducedMotion}
                />
                <p className="closed-tome__inscription">
                  “{AUTHOR_PROFILE.coverInscription}”
                </p>
                <p className="closed-tome__author">{AUTHOR_PROFILE.name}</p>
                <span className="closed-tome__prompt">
                  {reducedMotion ? 'Click to Open the Tome' : 'Select to Open'}
                </span>
              </div>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Subtle Progress Cue */}
      <p className="entrance-sequence-caption">
        {phase === 'approach' && 'Approaching the Archive Threshold…'}
        {phase === 'doors-open' && 'The Doors Unseal…'}
        {phase === 'book-focus' && 'THE UNWRITTEN STORY awaits — click the tome or wait to enter…'}
        {phase === 'book-opening' && 'Unfolding Chapter I…'}
      </p>
    </div>
  );
};
