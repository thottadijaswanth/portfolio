import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import { AnimatedEngravedDivider, AnimatedFiligreeCorner } from '../../motion/MotionPrimitives';
import { ProjectEntry } from '../../types/portfolio';
import { PortalArchway } from '../Illustrations/OrnamentalSvg';
import { TechIcon } from '../Illustrations/TechIcons';
import './ProjectShowcase.css';

interface ProjectShowcaseProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToChamber: () => void;
  onSelectProject: (projectId: string) => void;
  reducedMotion: boolean;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  project,
  allProjects,
  onBackToChamber,
  onSelectProject,
  reducedMotion,
}) => {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveShotIndex(0);
    setZoomOpen(false);
  }, [project.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveShotIndex((i) => (i + 1) % project.screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveShotIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen, project.screenshots.length]);

  const currentShot = project.screenshots[activeShotIndex] || project.screenshots[0];
  const hasMultipleShots = project.screenshots.length > 1;

  return (
    <motion.div
      className={`project-showcase project-showcase--${project.portalMotif}`}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.44, ease: ARCHIVE_EASE }}
    >
      {/* Top Return & Portal Switcher Bar */}
      <div className="project-showcase__nav">
        <button type="button" className="showcase-back-btn" onClick={onBackToChamber}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Return to Portal Chamber</span>
        </button>

        <nav className="showcase-switcher" aria-label="Switch project world">
          {allProjects.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`showcase-switcher__pill ${item.id === project.id ? 'is-active' : ''}`}
              onClick={() => onSelectProject(item.id)}
            >
              {item.roman}. {item.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Hero Header inside Obsidian-Framed Parchment */}
      <div className="project-hero">
        <div className="project-hero__emblem">
          <PortalArchway motif={project.portalMotif} className="project-hero__arch-svg" />
        </div>

        <div className="project-hero__info">
          <p className="project-hero__kicker">
            World {project.roman} · {project.category}
          </p>
          <h2 className="project-hero__title manuscript-display">{project.name}</h2>
          <p className="project-hero__tagline">{project.tagline}</p>

          {project.liveUrl && (
            <div className="project-hero__actions">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-primary"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>{project.liveLabel || 'Live Demo'}</span>
              </a>
            </div>
          )}
        </div>
      </div>

      <AnimatedEngravedDivider width="100%" reducedMotion={reducedMotion} />

      {/* Technical Narrative Grid */}
      <div className="project-narrative-grid">
        <article className="project-folio-card manuscript-hover-gold">
          <h3 className="project-folio-card__heading manuscript-heading">Overview</h3>
          <p>{project.overview}</p>
        </article>
        <article className="project-folio-card manuscript-hover-gold">
          <h3 className="project-folio-card__heading manuscript-heading">The Problem</h3>
          <p>{project.problem}</p>
        </article>
        <article className="project-folio-card manuscript-hover-gold">
          <h3 className="project-folio-card__heading manuscript-heading">The Solution</h3>
          <p>{project.solution}</p>
        </article>
      </div>

      {/* Features & Stack with Authentic Tech Icons */}
      <div className="project-specs-grid">
        <section className="project-folio-card">
          <h3 className="project-folio-card__heading manuscript-heading">Key Capabilities</h3>
          <ul className="project-features-list">
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </section>

        <section className="project-folio-card">
          <h3 className="project-folio-card__heading manuscript-heading">
            Technology Stack
          </h3>
          <ul className="project-stack-list">
            {project.stack.map((tech) => (
              <li key={tech} className="project-stack-chip">
                <TechIcon name={tech} size={14} className="project-stack-chip__icon" />
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          {project.languages && project.languages.length > 0 && (
            <div className="project-languages-block">
              <h4 className="project-folio-card__subheading manuscript-heading">
                Supported Languages
              </h4>
              <ul className="project-stack-list">
                {project.languages.map((lang) => (
                  <li key={lang} className="project-stack-chip project-stack-chip--wax">
                    <TechIcon name={lang} size={14} className="project-stack-chip__icon" />
                    <span>{lang}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Interactive Screenshot Gallery */}
      <section className="project-gallery" aria-label={`${project.name} screenshots`}>
        <div className="project-gallery__header">
          <div>
            <h3 className="project-folio-card__heading manuscript-heading">
              Archival Plates &amp; Screenshots
            </h3>
            <p className="project-gallery__count">
              Plate {activeShotIndex + 1} of {project.screenshots.length} — {currentShot.caption}
            </p>
          </div>
          <button
            type="button"
            className="gallery-zoom-btn"
            onClick={() => setZoomOpen(true)}
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>Inspect Full View</span>
          </button>
        </div>

        <div className="project-gallery__stage">
          <AnimatedFiligreeCorner
            position="top-left"
            className="gallery-corner gallery-corner--tl"
            reducedMotion={reducedMotion}
          />
          <AnimatedFiligreeCorner
            position="top-right"
            className="gallery-corner gallery-corner--tr"
            reducedMotion={reducedMotion}
          />
          <AnimatedFiligreeCorner
            position="bottom-left"
            className="gallery-corner gallery-corner--bl"
            reducedMotion={reducedMotion}
          />
          <AnimatedFiligreeCorner
            position="bottom-right"
            className="gallery-corner gallery-corner--br"
            reducedMotion={reducedMotion}
          />

          <button
            type="button"
            className="project-gallery__viewport"
            onClick={() => setZoomOpen(true)}
            aria-label={`Inspect ${currentShot.caption} in full screen`}
          >
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              className="project-gallery__img"
              loading="lazy"
            />
          </button>

          {hasMultipleShots && (
            <div className="project-gallery__controls">
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={() =>
                  setActiveShotIndex(
                    (i) => (i - 1 + project.screenshots.length) % project.screenshots.length,
                  )
                }
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="gallery-caption-pill">{currentShot.caption}</span>
              <button
                type="button"
                className="gallery-arrow-btn"
                onClick={() =>
                  setActiveShotIndex((i) => (i + 1) % project.screenshots.length)
                }
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {hasMultipleShots && (
          <div className="project-gallery__thumbs" role="list">
            {project.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                className={`gallery-thumb ${idx === activeShotIndex ? 'is-active' : ''}`}
                onClick={() => setActiveShotIndex(idx)}
                aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                aria-pressed={idx === activeShotIndex}
              >
                <img src={shot.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Fullscreen Screenshot Lightbox */}
      {zoomOpen && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} screenshot viewer`}
          onClick={() => setZoomOpen(false)}
        >
          <div className="screenshot-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <div className="screenshot-lightbox__bar">
              <span>
                {project.name} · Plate {activeShotIndex + 1} / {project.screenshots.length} —{' '}
                {currentShot.caption}
              </span>
              <button
                type="button"
                className="screenshot-lightbox__close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close screenshot viewer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="screenshot-lightbox__frame">
              <img src={currentShot.src} alt={currentShot.alt} />
            </div>
            {hasMultipleShots && (
              <div className="screenshot-lightbox__nav">
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex(
                      (i) => (i - 1 + project.screenshots.length) % project.screenshots.length,
                    )
                  }
                >
                  <ChevronLeft size={18} /> Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex((i) => (i + 1) % project.screenshots.length)
                  }
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};
