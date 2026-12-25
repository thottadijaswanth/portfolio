import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
  KineticHeading,
} from '../../motion/MotionPrimitives';
import { ProjectEntry } from '../../types/portfolio';
import { useModalA11y } from '../../utils/a11y';
import { GitHubGlyph, PortalArchway } from '../Illustrations/OrnamentalSvg';
import { TechIcon } from '../Illustrations/TechIcons';
import { ProjectEnvironmentStage } from '../ProjectEnvironments/ProjectEnvironmentStage';
import './ProjectShowcase.css';

interface ProjectShowcaseProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  slideDirection: 1 | -1;
  onBackToChamber: () => void;
  onSelectProject: (projectId: string, dir?: 1 | -1) => void;
  reducedMotion: boolean;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  project,
  allProjects,
  slideDirection,
  onBackToChamber,
  onSelectProject,
  reducedMotion,
}) => {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [shotDir, setShotDir] = useState<1 | -1>(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const galleryStageRef = useRef<HTMLDivElement | null>(null);
  const shotTouchRef = useRef<{ x: number; y: number } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useModalA11y(zoomOpen, lightboxRef);

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  useEffect(() => {
    setActiveShotIndex(0);
    setZoomOpen(false);
  }, [project.id]);

  // GSAP coordinated reveal for features, tech stack & opposing emblem drift inside each world
  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-hero__emblem',
        { x: slideDirection * -32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.62, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.project-stack-chip',
        { opacity: 0, y: 8, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          stagger: 0.04,
          ease: 'power2.out',
          delay: 0.14,
        },
      );

      gsap.fromTo(
        '.project-features-list li',
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.38,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.12,
        },
      );
    }, panelRef);

    return () => ctx.revert();
  }, [project.id, reducedMotion, slideDirection]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomOpen(false);
      } else if (e.key === 'ArrowRight') {
        setShotDir(1);
        setActiveShotIndex((i) => (i + 1) % project.screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        setShotDir(-1);
        setActiveShotIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen, project.screenshots.length]);

  const currentShot = project.screenshots[activeShotIndex] || project.screenshots[0];
  const hasMultipleShots = project.screenshots.length > 1;

  const handleGalleryTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) {
      shotTouchRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleGalleryTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!shotTouchRef.current || !hasMultipleShots) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - shotTouchRef.current.x;
    const dy = touch.clientY - shotTouchRef.current.y;
    shotTouchRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      e.stopPropagation();
      if (dx < 0) {
        setShotDir(1);
        setActiveShotIndex((i) => (i + 1) % project.screenshots.length);
      } else {
        setShotDir(-1);
        setActiveShotIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        onSelectProject(nextProject.id, 1);
      } else {
        onSelectProject(prevProject.id, -1);
      }
    }
  };

  const slideVariants = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: (dir: number) => ({
          opacity: 0,
          x: dir > 0 ? 72 : -72,
        }),
        animate: {
          opacity: 1,
          x: 0,
        },
        exit: (dir: number) => ({
          opacity: 0,
          x: dir > 0 ? -72 : 72,
        }),
      };

  return (
    <div
      className="project-showcase-shell"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Return & Horizontal World Switcher Bar */}
      <div className="project-showcase__nav">
        <button type="button" className="showcase-back-btn" onClick={onBackToChamber}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Portal Chamber</span>
        </button>

        <nav className="showcase-switcher" aria-label="Horizontal project worlds">
          {allProjects.map((item, idx) => {
            const isActive = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`showcase-switcher__pill ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectProject(item.id, idx >= currentIdx ? 1 : -1)}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-world-pill"
                    className="showcase-switcher__bg"
                    transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: ARCHIVE_EASE }}
                  />
                )}
                <span className="showcase-switcher__label">
                  {item.roman}. {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="showcase-step-arrows">
          <button
            type="button"
            className="showcase-step-btn"
            onClick={() => onSelectProject(prevProject.id, -1)}
            aria-label={`Previous world: ${prevProject.name}`}
            title={`Previous: ${prevProject.name}`}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="showcase-step-count">
            {currentIdx + 1} / {allProjects.length}
          </span>
          <button
            type="button"
            className="showcase-step-btn"
            onClick={() => onSelectProject(nextProject.id, 1)}
            aria-label={`Next world: ${nextProject.name}`}
            title={`Next: ${nextProject.name}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Project Panel */}
      <div className="project-slide-viewport">
        <AnimatePresence mode="wait" custom={slideDirection}>
          <motion.div
            ref={panelRef}
            key={project.id}
            custom={slideDirection}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: reducedMotion ? 0.14 : 0.44, ease: ARCHIVE_EASE }}
            className={`project-showcase project-showcase--${project.portalMotif}`}
          >
            {/* Hero Header */}
            <div className="project-hero">
              <div className="project-hero__emblem">
                <PortalArchway motif={project.portalMotif} className="project-hero__arch-svg" />
              </div>

              <div className="project-hero__info">
                <div className="project-hero__kicker-row">
                  <p className="project-hero__kicker">
                    World {project.roman} · {project.category}
                  </p>
                  {project.status && (
                    <span className="project-hero__status">{project.status}</span>
                  )}
                </div>
                <KineticHeading
                  text={project.name}
                  as="h2"
                  className="project-hero__title manuscript-display"
                  reducedMotion={reducedMotion}
                />
                <p className="project-hero__tagline">{project.tagline}</p>

                {(project.liveUrl || project.apkUrl || project.githubUrl) && (
                  <div className="project-hero__actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-primary"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>{project.liveLabel || 'Live Demo'}</span>
                      </a>
                    )}
                    {project.apkUrl && (
                      <a
                        href={project.apkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-primary"
                      >
                        <Download size={16} aria-hidden="true" />
                        <span>{project.apkLabel || 'Download APK'}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-secondary"
                      >
                        <GitHubGlyph size={16} />
                        <span>View on GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Project-Specific Living Animated Environment */}
            <ProjectEnvironmentStage
              projectId={project.id}
              projectName={project.name}
              reducedMotion={reducedMotion}
            />

            {project.highlights && project.highlights.length > 0 && (
              <section className="project-highlights" aria-label="Technical highlights">
                <h3 className="project-highlights__heading manuscript-heading">
                  Technical Highlights
                </h3>
                <ul className="project-highlights__grid">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="project-highlight-pill manuscript-hover-gold">
                      <Sparkles size={14} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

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
                <h3 className="project-folio-card__heading manuscript-heading">Key Features</h3>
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

            {/* Masked Screenshot Slide Gallery */}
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

              <div
                ref={galleryStageRef}
                className="project-gallery__stage"
                onTouchStart={handleGalleryTouchStart}
                onTouchEnd={handleGalleryTouchEnd}
              >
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

                <AnimatePresence mode="wait">
                  <motion.button
                    key={currentShot.src}
                    type="button"
                    className="project-gallery__viewport"
                    onClick={() => setZoomOpen(true)}
                    aria-label={`Inspect ${currentShot.caption} in full screen`}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, x: shotDir * 24, clipPath: 'inset(0 8% 0 8%)' }
                    }
                    animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0%)' }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: shotDir * -24 }}
                    transition={{ duration: 0.34, ease: ARCHIVE_EASE }}
                  >
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      className="project-gallery__img"
                      loading="lazy"
                    />
                  </motion.button>
                </AnimatePresence>

                {hasMultipleShots && (
                  <div className="project-gallery__controls">
                    <button
                      type="button"
                      className="gallery-arrow-btn"
                      onClick={() => {
                        setShotDir(-1);
                        setActiveShotIndex(
                          (i) => (i - 1 + project.screenshots.length) % project.screenshots.length,
                        );
                      }}
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span className="gallery-caption-pill">{currentShot.caption}</span>
                    <button
                      type="button"
                      className="gallery-arrow-btn"
                      onClick={() => {
                        setShotDir(1);
                        setActiveShotIndex((i) => (i + 1) % project.screenshots.length);
                      }}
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
                      onClick={() => {
                        setShotDir(idx >= activeShotIndex ? 1 : -1);
                        setActiveShotIndex(idx);
                      }}
                      aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                      aria-pressed={idx === activeShotIndex}
                    >
                      <img src={shot.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Bottom Horizontal World Step Footer */}
            <div className="showcase-bottom-rail">
              <button
                type="button"
                className="showcase-rail-btn"
                onClick={() => onSelectProject(prevProject.id, -1)}
              >
                <ChevronLeft size={16} />
                <span>
                  <small>Previous World</small>
                  <strong>{prevProject.name}</strong>
                </span>
              </button>

              <span className="showcase-rail-hint">Swipe or use tabs to travel across worlds</span>

              <button
                type="button"
                className="showcase-rail-btn showcase-rail-btn--next"
                onClick={() => onSelectProject(nextProject.id, 1)}
              >
                <span>
                  <small>Next World</small>
                  <strong>{nextProject.name}</strong>
                </span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {zoomOpen && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} screenshot viewer`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            ref={lightboxRef}
            tabIndex={-1}
            className="screenshot-lightbox__inner"
            onClick={(e) => e.stopPropagation()}
          >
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
                  onClick={() => {
                    setShotDir(-1);
                    setActiveShotIndex(
                      (i) => (i - 1 + project.screenshots.length) % project.screenshots.length,
                    );
                  }}
                >
                  <ChevronLeft size={18} /> Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShotDir(1);
                    setActiveShotIndex((i) => (i + 1) % project.screenshots.length);
                  }}
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
