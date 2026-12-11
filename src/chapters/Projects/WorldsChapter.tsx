import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ARCHIVE_EASE, PORTAL_CARD_VARIANTS } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  KineticHeading,
  ParchmentPlate,
} from '../../motion/MotionPrimitives';
import { PortalArchway } from '../../components/Illustrations/OrnamentalSvg';
import { TechIcon } from '../../components/Illustrations/TechIcons';
import { ProjectShowcase } from '../../components/ProjectShowcase/ProjectShowcase';
import './WorldsChapter.css';

interface WorldsChapterProps {
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  reducedMotion: boolean;
}

export const WorldsChapter: React.FC<WorldsChapterProps> = ({
  selectedProjectId,
  onSelectProject,
  reducedMotion,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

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

  return (
    <div className="worlds-chapter">
      <AnimatePresence mode="wait">
        {activeProject ? (
          <motion.div
            key="worlds-showcase-mode"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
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
              Five engraved portals stand within this sanctum, each housing a distinct engineered world. Approach any archway to awaken its runes, or step through to glide horizontally across all five showcases.
            </p>

            <div className="portals-chamber">
              {PROJECTS.map((project, idx) => {
                const isHovered = hoveredId === project.id;
                return (
                  <motion.div
                    key={project.id}
                    custom={idx}
                    variants={reducedMotion ? undefined : PORTAL_CARD_VARIANTS}
                    initial={reducedMotion ? false : 'hidden'}
                    animate="visible"
                  >
                    <ParchmentPlate reducedMotion={reducedMotion} maxTilt={3.5}>
                      <article
                        className={`portal-gateway portal-gateway--${project.portalMotif} ${
                          isHovered ? 'is-awakened' : ''
                        }`}
                        onMouseEnter={() => setHoveredId(project.id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                      >
                        <button
                          type="button"
                          className="portal-gateway__trigger"
                          onClick={() => handleStepProject(project.id, 1)}
                          aria-label={`Enter Portal ${project.roman}: ${project.name}`}
                        >
                          <span className="portal-gateway__crest">Portal {project.roman}</span>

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
                            <span>Step Through Portal</span>
                          </span>
                        </button>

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
                      </article>
                    </ParchmentPlate>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
