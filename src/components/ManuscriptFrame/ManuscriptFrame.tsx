import React from 'react';
import { EngravedDivider, FiligreeCorner } from '../Illustrations/OrnamentalSvg';
import './ManuscriptFrame.css';

interface ManuscriptFrameProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'parchment' | 'obsidian' | 'inset';
  headerKicker?: string;
  headerTitle?: string;
  headerSubtitle?: string;
}

export const ManuscriptFrame: React.FC<ManuscriptFrameProps> = ({
  children,
  className = '',
  variant = 'parchment',
  headerKicker,
  headerTitle,
  headerSubtitle,
}) => {
  return (
    <section className={`manuscript-frame manuscript-frame--${variant} ${className}`}>
      <FiligreeCorner position="top-left" className="manuscript-corner manuscript-corner--tl" />
      <FiligreeCorner position="top-right" className="manuscript-corner manuscript-corner--tr" />
      <FiligreeCorner position="bottom-left" className="manuscript-corner manuscript-corner--bl" />
      <FiligreeCorner position="bottom-right" className="manuscript-corner manuscript-corner--br" />

      {(headerKicker || headerTitle || headerSubtitle) && (
        <header className="manuscript-frame__header">
          {headerKicker && <p className="manuscript-frame__kicker">{headerKicker}</p>}
          {headerTitle && <h2 className="manuscript-frame__title manuscript-display">{headerTitle}</h2>}
          {headerSubtitle && <p className="manuscript-frame__subtitle">{headerSubtitle}</p>}
          <EngravedDivider className="manuscript-frame__divider" width="min(360px, 85%)" />
        </header>
      )}

      <div className="manuscript-frame__body">{children}</div>
    </section>
  );
};
