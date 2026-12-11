import React, { useEffect } from 'react';
import { X, Compass, Briefcase } from 'lucide-react';
import { AUTHOR_PROFILE, CHAPTERS } from '../../data/author';
import { ChapterId } from '../../types/portfolio';
import { EngravedDivider, FiligreeCorner } from '../Illustrations/OrnamentalSvg';
import './TableOfContents.css';

interface TableOfContentsProps {
  isOpen: boolean;
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenProfessionalView: () => void;
  onClose: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  isOpen,
  currentChapter,
  onSelectChapter,
  onOpenProfessionalView,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="toc-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="toc-heading"
      onClick={onClose}
    >
      <div className="toc-panel parchment-surface" onClick={(e) => e.stopPropagation()}>
        <FiligreeCorner position="top-left" className="toc-corner toc-corner--tl" />
        <FiligreeCorner position="top-right" className="toc-corner toc-corner--tr" />
        <FiligreeCorner position="bottom-left" className="toc-corner toc-corner--bl" />
        <FiligreeCorner position="bottom-right" className="toc-corner toc-corner--br" />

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
          <EngravedDivider width="240px" />
        </header>

        <nav aria-label="Chapters">
          <ol className="toc-list">
            {CHAPTERS.map((chapter) => {
              const active = chapter.id === currentChapter;
              return (
                <li key={chapter.id}>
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
                </li>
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
      </div>
    </div>
  );
};
