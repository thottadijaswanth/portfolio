import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { EngravedDivider, PortalArchway } from '../../components/Illustrations/OrnamentalSvg';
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
  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  if (activeProject) {
    return (
      <div className="worlds-chapter">
        <ProjectShowcase
          project={activeProject}
          allProjects={PROJECTS}
          onBackToChamber={() => onSelectProject(null)}
          onSelectProject={(id) => onSelectProject(id)}
          reducedMotion={reducedMotion}
        />
      </div>
    );
  }

  return (
    <div className="worlds-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter III</p>
        <h1 className="chapter-banner__title manuscript-display">
          The Worlds I&apos;ve Built
        </h1>
        <p className="chapter-banner__subtitle">“Projects and Engineering”</p>
        <EngravedDivider width="min(340px, 85%)" />
      </header>

      <p className="worlds-intro">
        Five engraved portals stand inside this chamber. Choose any archway to step inside its dedicated showcase—complete with architectural context, verified stack, live deployment link, and captured screens.
      </p>

      <div className="portals-chamber">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            className="portal-gateway"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: idx * 0.06 }}
          >
            <button
              type="button"
              className="portal-gateway__trigger"
              onClick={() => onSelectProject(project.id)}
              aria-label={`Enter Portal ${project.roman}: ${project.name}`}
            >
              <span className="portal-gateway__crest">Portal {project.roman}</span>

              <div className="portal-gateway__arch">
                <PortalArchway motif={project.portalMotif} className="portal-gateway__svg" />
              </div>

              <span className="portal-gateway__category">{project.category}</span>
              <h2 className="portal-gateway__name manuscript-display">{project.name}</h2>
              <p className="portal-gateway__tagline">{project.tagline}</p>

              <div className="portal-gateway__stack">
                {project.stack.slice(0, 4).map((item) => (
                  <span key={item} className="portal-gateway__rune">
                    {item}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="portal-gateway__rune">+{project.stack.length - 4}</span>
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
          </motion.article>
        ))}
      </div>
    </div>
  );
};
