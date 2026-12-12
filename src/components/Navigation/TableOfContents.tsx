import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Compass, Briefcase } from 'lucide-react';
import { AUTHOR_PROFILE, CHAPTERS } from '../../data/author';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
} from '../../motion/MotionPrimitives';
import { useModalA11y } from '../../utils/a11y';
import { ChapterId } from '../../types/portfolio';
import './TableOfContents.css';

interface TableOfContentsProps {
  isOpen: boolean;
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenProfessionalView: () => void;
  onClose: () => void;
  reducedMotion?: boolean;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  isOpen,
  currentChapter,
  onSelectChapter,
  onOpenProfessionalView,
  onClose,
  reducedMotion = false,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  useModalA11y(isOpen, panelRef);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="toc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="toc-heading"
          onClick={onClose}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="toc-panel parchment-surface"
            onClick={(e) => e.stopPropagation()}
            initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.3, ease: ARCHIVE_EASE }}
          >
            <AnimatedFiligreeCorner
              position="top-left"
              className="toc-corner toc-corner--tl"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="top-right"
              className="toc-corner toc-corner--tr"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="bottom-left"
              className="toc-corner toc-corner--bl"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="bottom-right"
              className="toc-corner toc-corner--br"
              reducedMotion={reducedMotion}
            />

            <button
              type="button"
              className="toc-close-btn"
              onClick={onClose}
              aria-label="Close Table of Contents"
            >
              <X size={20} />
            </button>

            <header className="toc-header">
              <p className="manuscript-caption">Index Librorum · {AUTHOR_PROFILE.bookTitle}</p>
              <h2 id="toc-heading" className="toc-title manuscript-display">
                Table of Contents
              </h2>
              <AnimatedEngravedDivider width="240px" reducedMotion={reducedMotion} />
            </header>

            <nav aria-label="Chapters">
              <ol className="toc-list">
                {CHAPTERS.map((chapter, idx) => {
                  const active = chapter.id === currentChapter;
                  return (
                    <motion.li
                      key={chapter.id}
                      initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.32, delay: idx * 0.04, ease: ARCHIVE_EASE }}
                    >
                      <button
                        type="button"
                        className={`toc-item ${active ? 'is-active' : ''}`}
                        onClick={() => {
                          onSelectChapter(chapter.id);
                          onClose();
                        }}
                      >
                        <span className="toc-item__roman">{chapter.roman}</span>
                        <span className="toc-item__text">
                          <span className="toc-item__title">{chapter.title}</span>
                          <span className="toc-item__subtitle">{chapter.subtitle}</span>
                        </span>
                        <span className="toc-item__action">
                          {active ? 'Reading' : 'Turn to Folio →'}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ol>
            </nav>

            <div className="toc-footer">
              <button
                type="button"
                className="toc-utility-btn"
                onClick={() => {
                  onClose();
                  onOpenProfessionalView();
                }}
              >
                <Briefcase size={16} aria-hidden="true" />
                <span>Switch to Quick Professional View</span>
              </button>
              <span className="toc-hint">
                <Compass size={14} aria-hidden="true" />
                <span>Tip: Use Left / Right arrow keys to turn folios</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
