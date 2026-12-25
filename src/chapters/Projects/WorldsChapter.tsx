import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, Download, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  KineticHeading,
  ParchmentPlate,
} from '../../motion/MotionPrimitives';
import { GitHubGlyph, PortalArchway } from '../../components/Illustrations/OrnamentalSvg';
import { TechIcon } from '../../components/Illustrations/TechIcons';
import { ProjectShowcase } from '../../components/ProjectShowcase/ProjectShowcase';
import './WorldsChapter.css';

interface WorldsChapterProps {
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  reducedMotion: boolean;
}

/** Computes shortest circular signed offset in [-2, -1, 0, 1, 2] */
function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const WorldsChapter: React.FC<WorldsChapterProps> = ({
  selectedProjectId,
  onSelectProject,
  reducedMotion,
}) => {
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 680 : false,
  );

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 680);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync carousel focus when returning from a selected project
  useEffect(() => {
    if (!selectedProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProjectId);
    if (idx >= 0) setActiveCarouselIdx(idx);
  }, [selectedProjectId]);

  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  const stepCarousel = useCallback((delta: 1 | -1) => {
    setActiveCarouselIdx((prev) => (prev + delta + PROJECTS.length) % PROJECTS.length);
  }, []);

  const handleStepProject = (nextId: string, dir?: 1 | -1) => {
    if (dir) {
      setSlideDirection(dir);
    } else if (activeProject) {
      const prevIdx = PROJECTS.findIndex((p) => p.id === activeProject.id);
      const nextIdx = PROJECTS.findIndex((p) => p.id === nextId);
      setSlideDirection(nextIdx >= prevIdx ? 1 : -1);
    } else {
      setSlideDirection(1);
    }
    onSelectProject(nextId);
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      stepCarousel(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      stepCarousel(-1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Do not start swipe gesture from links or inner controls
    if ((e.target as HTMLElement).closest('a')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepCarousel(dx < 0 ? 1 : -1);
    }
  };

  const centeredProject = PROJECTS[activeCarouselIdx] || PROJECTS[0];

  return (
    <div className="worlds-chapter">
      <AnimatePresence mode="wait">
        {activeProject ? (
          <motion.div
            key="worlds-showcase-mode"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: ARCHIVE_EASE }}
          >
            <ProjectShowcase
              project={activeProject}
              allProjects={PROJECTS}
              slideDirection={slideDirection}
              onBackToChamber={() => onSelectProject(null)}
              onSelectProject={handleStepProject}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        ) : (
          <motion.div
            key="portal-chamber"
            className="worlds-chamber-view"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <header className="chapter-banner">
              <p className="manuscript-caption">Chapter III</p>
              <KineticHeading
                text="The Worlds I've Built"
                className="chapter-banner__title manuscript-display"
                reducedMotion={reducedMotion}
              />
              <p className="chapter-banner__subtitle">“Projects and Engineering”</p>
              <AnimatedEngravedDivider
                width="min(340px, 85%)"
                reducedMotion={reducedMotion}
              />
            </header>

            <p className="worlds-intro">
              Six engraved portals revolve within this sanctum. Swipe, drag, or turn the orbital controls to summon a gateway to the center—then step through to explore its live engineered world.
            </p>

            {/* 3D Perspective Horizontal Portal Carousel */}
            <div
              className="portal-carousel-shell"
              role="region"
              aria-roledescription="carousel"
              aria-label="Engraved Project Portals"
              tabIndex={0}
              onKeyDown={handleCarouselKeyDown}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              <button
                type="button"
                className="portal-orbit-btn portal-orbit-btn--prev"
                onClick={() => stepCarousel(-1)}
                aria-label="Orbit to previous portal"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="portal-carousel-stage">
                {PROJECTS.map((project, idx) => {
                  const offset = getCircularOffset(idx, activeCarouselIdx, PROJECTS.length);
                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isHovered = hoveredId === project.id;

                  const xStep = isMobileViewport ? 74 : 66;
                  const translateX = offset * xStep;
                  const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : absOffset === 2 ? 0.64 : 0.52;
                  const rotateY = reducedMotion ? 0 : offset * -20;
                  const opacity = isCenter
                    ? 1
                    : absOffset === 1
                      ? isMobileViewport
                        ? 0.32
                        : 0.72
                      : absOffset === 2
                        ? 0.22
                        : 0;
                  const zIndex = 10 - absOffset * 3;

                  return (
                    <motion.div
                      key={project.id}
                      className={`portal-carousel-slide ${isCenter ? 'is-center' : 'is-wing'}`}
                      style={{ zIndex, pointerEvents: absOffset >= 3 ? 'none' : 'auto' }}
                      initial={false}
                      animate={{
                        x: `${translateX}%`,
                        scale,
                        rotateY,
                        opacity,
                      }}
                      transition={{
                        duration: reducedMotion ? 0.01 : 0.54,
                        ease: ARCHIVE_EASE,
                      }}
                    >
                      <ParchmentPlate
                        reducedMotion={reducedMotion || !isCenter}
                        maxTilt={3.5}
                      >
                        <article
                          className={`portal-gateway portal-gateway--${project.portalMotif} ${
                            isHovered || isCenter ? 'is-awakened' : ''
                          } ${isCenter ? 'is-focused-portal' : ''}`}
                          onMouseEnter={() => setHoveredId(project.id)}
                          onMouseLeave={() =>
                            setHoveredId((prev) => (prev === project.id ? null : prev))
                          }
                        >
                          <button
                            type="button"
                            className="portal-gateway__trigger"
                            onClick={() => {
                              if (isCenter) {
                                handleStepProject(project.id, 1);
                              } else {
                                setActiveCarouselIdx(idx);
                              }
                            }}
                            aria-label={
                              isCenter
                                ? `Enter Portal ${project.roman}: ${project.name}`
                                : `Bring Portal ${project.roman} (${project.name}) to center`
                            }
                          >
                            <span className="portal-gateway__crest">
                              Portal {project.roman}
                            </span>
                            {project.status && (
                              <span className="portal-gateway__status">{project.status}</span>
                            )}

                            <div className="portal-gateway__arch">
                              <span className="portal-gateway__aura" aria-hidden="true" />
                              <PortalArchway
                                motif={project.portalMotif}
                                className="portal-gateway__svg"
                              />
                            </div>

                            <span className="portal-gateway__category">{project.category}</span>
                            <h2 className="portal-gateway__name manuscript-display">
                              {project.name}
                            </h2>
                            <p className="portal-gateway__tagline">{project.tagline}</p>

                            <div className="portal-gateway__stack">
                              {project.stack.slice(0, 4).map((item) => (
                                <span key={item} className="portal-gateway__rune">
                                  <TechIcon name={item} size={11} />
                                  <span>{item}</span>
                                </span>
                              ))}
                              {project.stack.length > 4 && (
                                <span className="portal-gateway__rune">
                                  +{project.stack.length - 4}
                                </span>
                              )}
                            </div>

                            <span className="portal-gateway__enter">
                              <Compass size={15} aria-hidden="true" />
                              <span>{isCenter ? 'Step Through Portal' : 'Focus Portal'}</span>
                            </span>
                          </button>

                          {isCenter && (project.liveUrl || project.apkUrl || project.githubUrl) && (
                            <div className="portal-gateway__direct-row">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="portal-gateway__direct-link"
                                >
                                  <ExternalLink size={13} aria-hidden="true" />
                                  <span>{project.liveLabel || 'Live Demo'}</span>
                                </a>
                              )}
                              {project.apkUrl && (
                                <a
                                  href={project.apkUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="portal-gateway__direct-link"
                                >
                                  <Download size={13} aria-hidden="true" />
                                  <span>{project.apkLabel || 'Download APK'}</span>
                                </a>
                              )}
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="portal-gateway__direct-link"
                                >
                                  <GitHubGlyph size={13} />
                                  <span>GitHub</span>
                                </a>
                              )}
                            </div>
                          )}
                        </article>
                      </ParchmentPlate>
                    </motion.div>
                  );
                })}
              </div>

              <button
                type="button"
                className="portal-orbit-btn portal-orbit-btn--next"
                onClick={() => stepCarousel(1)}
                aria-label="Orbit to next portal"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Portal Seal Selector Dock & Center World Summary */}
            <div className="portal-dock-panel">
              <div className="portal-dock-tabs" role="tablist" aria-label="Select project portal">
                {PROJECTS.map((item, idx) => {
                  const isActive = idx === activeCarouselIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`portal-dock-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveCarouselIdx(idx)}
                    >
                      <span className="portal-dock-tab__roman">{item.roman}</span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="portal-dock-overview" aria-live="polite">
                <strong>{centeredProject.name}:</strong> {centeredProject.overview}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
