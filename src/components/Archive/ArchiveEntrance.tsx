import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, SkipForward, Volume2 } from 'lucide-react';
import { ARCHIVIST_INTRO_LINES, AUTHOR_PROFILE } from '../../data/author';
import { AstrolabeSeal, EngravedDivider, FiligreeCorner } from '../Illustrations/OrnamentalSvg';
import './ArchiveEntrance.css';

interface ArchiveEntranceProps {
  onExplore: () => void;
  onEnterDirectly: () => void;
  onQuickProfessionalView: () => void;
  onSpeakIntro: (text: string) => void;
  speechSupported: boolean;
  reducedMotion: boolean;
}

export const ArchiveEntrance: React.FC<ArchiveEntranceProps> = ({
  onExplore,
  onEnterDirectly,
  onQuickProfessionalView,
  onSpeakIntro,
  speechSupported,
  reducedMotion,
}) => {
  const [lineIndex, setLineIndex] = useState(2);

  const visibleLines = ARCHIVIST_INTRO_LINES.slice(0, lineIndex + 1);
  const hasMoreDialogue = lineIndex < ARCHIVIST_INTRO_LINES.length - 1;

  return (
    <div className="archive-entrance">
      <div className="archive-entrance__top-actions">
        <button
          type="button"
          className="archive-ghost-btn"
          onClick={onQuickProfessionalView}
        >
          Quick Professional View
        </button>
        <button
          type="button"
          className="archive-ghost-btn"
          onClick={onEnterDirectly}
        >
          <SkipForward size={15} aria-hidden="true" />
          <span>Skip Intro</span>
        </button>
      </div>

      <motion.div
        className="archive-entrance__stage"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Resting Closed Tome */}
        <div className="closed-tome" aria-label={`${AUTHOR_PROFILE.bookTitle} cover`}>
          <div className="closed-tome__spine" aria-hidden="true" />
          <div className="closed-tome__cover">
            <FiligreeCorner position="top-left" className="closed-tome__corner closed-tome__corner--tl" />
            <FiligreeCorner position="top-right" className="closed-tome__corner closed-tome__corner--tr" />
            <FiligreeCorner position="bottom-left" className="closed-tome__corner closed-tome__corner--bl" />
            <FiligreeCorner position="bottom-right" className="closed-tome__corner closed-tome__corner--br" />

            <p className="closed-tome__kicker">{AUTHOR_PROFILE.archiveTitle}</p>
            <AstrolabeSeal className="closed-tome__seal" />
            <h1 className="closed-tome__title manuscript-display">
              {AUTHOR_PROFILE.bookTitle}
            </h1>
            <EngravedDivider className="closed-tome__divider" width="210px" />
            <p className="closed-tome__inscription">
              “{AUTHOR_PROFILE.coverInscription}”
            </p>
            <p className="closed-tome__author">{AUTHOR_PROFILE.name}</p>
          </div>
        </div>

        {/* The Archivist Dialogue Panel */}
        <div className="archivist-dialogue">
          <div className="archivist-dialogue__header">
            <span className="archivist-dialogue__speaker">The Archivist</span>
            {speechSupported && (
              <button
                type="button"
                className="archivist-dialogue__listen"
                onClick={() => onSpeakIntro(visibleLines.join(' '))}
                title="Listen to The Archivist"
              >
                <Volume2 size={14} aria-hidden="true" />
                <span>Listen</span>
              </button>
            )}
          </div>

          <div className="archivist-dialogue__lines">
            {visibleLines.map((line, idx) => (
              <motion.p
                key={line}
                className={`archivist-dialogue__line ${idx === visibleLines.length - 1 ? 'is-latest' : ''}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                “{line}”
              </motion.p>
            ))}
          </div>

          {hasMoreDialogue && (
            <button
              type="button"
              className="archivist-dialogue__continue"
              onClick={() => setLineIndex((prev) => Math.min(prev + 1, ARCHIVIST_INTRO_LINES.length - 1))}
            >
              Continue listening to the Archivist →
            </button>
          )}

          <div className="archivist-dialogue__choices">
            <button
              type="button"
              className="archive-primary-btn"
              onClick={onExplore}
            >
              <Compass size={18} aria-hidden="true" />
              <span>Explore the Archive</span>
            </button>
            <button
              type="button"
              className="archive-secondary-btn"
              onClick={onEnterDirectly}
            >
              <BookOpen size={17} aria-hidden="true" />
              <span>Enter Directly</span>
            </button>
          </div>

          <p className="archivist-dialogue__hint">
            Five chapters inside · Navigate freely in any order · Audio disabled by default
          </p>
        </div>
      </motion.div>
    </div>
  );
};
