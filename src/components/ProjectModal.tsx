import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { ProjectItem } from '../data/portfolio';
import { DotLinkBoard } from './DotLinkBoard';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialPlateIndex?: number;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialPlateIndex = 0,
  onClose,
}: ProjectModalProps) {
  const [plateIdx, setPlateIdx] = useState(initialPlateIndex);

  useEffect(() => {
    setPlateIdx(initialPlateIndex);
  }, [project, initialPlateIndex]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project.plates.length) return;
      if (e.key === 'ArrowRight') {
        setPlateIdx((i) => (i + 1) % project.plates.length);
      }
      if (e.key === 'ArrowLeft') {
        setPlateIdx((i) => (i - 1 + project.plates.length) % project.plates.length);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const activePlate = project?.plates[plateIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040507]/92 p-3 backdrop-blur-md md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#F4F1EA]/[0.14] bg-[#0B0D11]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#F4F1EA]/[0.1] px-5 py-4 md:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#D4B483]">
                  {project.index}
                </span>
                <span className="h-3.5 w-[1px] bg-[#F4F1EA]/20" />
                <h3 className="text-lg font-medium tracking-[-0.02em] text-[#F4F1EA] md:text-xl">
                  {project.name}
                </h3>
                <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase sm:inline">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/16 text-[#F4F1EA] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-5 md:p-8">
              {/* Visual Showcase */}
              {project.plates.length > 0 && activePlate ? (
                <div className="mb-8">
                  <div className="relative overflow-hidden border border-[#F4F1EA]/[0.1] bg-[#07080A]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePlate.src}
                        src={activePlate.src}
                        alt={`${project.name} — ${activePlate.label}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="aspect-[16/10] w-full object-contain bg-[#07080A]"
                      />
                    </AnimatePresence>

                    {project.plates.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPlateIdx(
                              (i) => (i - 1 + project.plates.length) % project.plates.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#F4F1EA]/20 bg-[#07080A]/80 text-[#F4F1EA] backdrop-blur transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPlateIdx((i) => (i + 1) % project.plates.length)
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#F4F1EA]/20 bg-[#07080A]/80 text-[#F4F1EA] backdrop-blur transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption + Plate Switcher */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-light text-[#B5B2AA]">
                      <span className="mr-2 font-mono text-[10px] text-[#D4B483]">
                        {plateIdx + 1} / {project.plates.length}
                      </span>
                      {activePlate.caption}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.plates.map((plate, i) => (
                        <button
                          key={plate.src}
                          type="button"
                          onClick={() => setPlateIdx(i)}
                          className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors ${
                            i === plateIdx
                              ? 'border-[#D4B483] bg-[#D4B483]/15 text-[#D4B483]'
                              : 'border-[#F4F1EA]/12 text-[#9A9890] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
                          }`}
                        >
                          {plate.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mb-8 max-w-md mx-auto">
                  <DotLinkBoard />
                </div>
              )}

              {/* Case Study Details */}
              <div className="grid grid-cols-1 gap-8 border-t border-[#F4F1EA]/[0.08] pt-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4B483] uppercase">
                      Overview
                    </p>
                    <p className="mt-2 text-base font-light leading-relaxed text-[#E6E3DC]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="border-t border-[#F4F1EA]/[0.08] pt-4">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9890] uppercase">
                        The Problem
                      </p>
                      <p className="mt-2 text-sm font-light leading-relaxed text-[#9A9890]">
                        {project.problem}
                      </p>
                    </div>
                    <div className="border-t border-[#F4F1EA]/[0.08] pt-4">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4B483] uppercase">
                        The Approach
                      </p>
                      <p className="mt-2 text-sm font-light leading-relaxed text-[#C8C5BD]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#F4F1EA]/[0.08] pt-4">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9890] uppercase">
                      Key Engineering Features
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#C8C5BD]"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4B483]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right meta & links */}
                <div className="space-y-6 lg:col-span-5">
                  <div className="border border-[#F4F1EA]/[0.1] bg-[#0F1217] p-5">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9890] uppercase">
                      Technology Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#F4F1EA]/[0.1] bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#E6E3DC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.supportedLanguages && (
                      <div className="mt-5 border-t border-[#F4F1EA]/[0.08] pt-4">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9890] uppercase">
                          Supported Languages
                        </p>
                        <p className="mt-2 font-mono text-xs text-[#D4B483]">
                          {project.supportedLanguages.join(' · ')}
                        </p>
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="mt-6 flex flex-col gap-2.5 border-t border-[#F4F1EA]/[0.08] pt-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-[#D4B483] px-4 py-3 font-mono text-xs font-medium tracking-[0.12em] text-[#07080A] uppercase transition-colors hover:bg-[#E5CFA8]"
                        >
                          Open Live Demo
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {project.releaseUrl && (
                        <a
                          href={project.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-[#F4F1EA] px-4 py-3 font-mono text-xs font-medium tracking-[0.12em] text-[#07080A] uppercase transition-colors hover:bg-[#D4B483]"
                        >
                          Download {project.releaseLabel || 'Release'}
                          <Download className="h-4 w-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-[#F4F1EA]/20 px-4 py-3 font-mono text-xs tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <GithubIcon className="h-3.5 w-3.5" />
                            View Source on GitHub
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
