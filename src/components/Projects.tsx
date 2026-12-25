import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Layers, Maximize2, Terminal } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { DotLinkBoard } from './DotLinkBoard';
import { Magnetic } from './MagneticButton';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem, initialPlate?: number) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectMetaActions({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <Magnetic strength={0.2}>
        <button
          type="button"
          onClick={onSelect}
          data-cursor="CASE"
          className="group inline-flex items-center gap-2 bg-[#F4F1EA] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#07080A] uppercase transition-colors hover:bg-[#D4B483]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Explore Project
        </button>
      </Magnetic>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="LIVE"
          className="group inline-flex items-center gap-1.5 border border-[#F4F1EA]/18 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
        >
          Live Demo
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/18 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
        >
          <Download className="h-3.5 w-3.5" />
          {project.releaseLabel || 'Release'}
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/18 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          GitHub
        </a>
      )}
    </div>
  );
}

/* 01. ResumeIQ — Widescreen Editorial Split with Tabbed Preview */
function ResumeIQShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const plate = project.plates[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease }}
      className="grid grid-cols-1 gap-10 border-b border-[#F4F1EA]/[0.09] pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24"
    >
      {/* Left Narrative */}
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#D4B483]">{project.index}</span>
          <span className="h-[1px] w-7 bg-[#D4B483]/50" />
          <span className="text-[#9A9890]">{project.category}</span>
        </div>

        <h3 className="mt-4 text-4xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#D4B483] md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm font-light leading-[1.75] text-[#9A9890] md:text-[0.97rem]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#C8C5BD]"
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectMetaActions project={project} onSelect={() => onSelect(idx)} />
      </div>

      {/* Right Interactive Widescreen Frame */}
      <div className="lg:col-span-7">
        <div
          data-cursor="INSPECT"
          onClick={() => onSelect(idx)}
          className="group relative overflow-hidden border border-[#F4F1EA]/[0.12] bg-[#14151B] p-2.5 md:p-3"
        >
          <div className="overflow-hidden border border-[#F4F1EA]/[0.06] bg-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={plate.src}
                src={plate.src}
                alt={`ResumeIQ ${plate.label}`}
                loading="lazy"
                initial={{ opacity: 0.4, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Plate Switcher Bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.plates.slice(0, 5).map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setIdx(i)}
                className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                  idx === i
                    ? 'border-[#D4B483] bg-[#D4B483] text-[#07080A] font-medium'
                    : 'border-[#F4F1EA]/12 text-[#9A9890] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#66645E]">
            {project.plates.length} Screens
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* 02. DataLens — Seamless Dark-on-Dark Filmstrip Showcase */
function DataLensShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const featuredPlates = project.plates.slice(0, 6);
  const active = featuredPlates[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, ease }}
      className="border-b border-[#F4F1EA]/[0.09] pb-20 lg:pb-24"
    >
      {/* Top Split Header */}
      <div className="mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
            <span className="text-[#D4B483]">{project.index}</span>
            <span className="h-[1px] w-7 bg-[#D4B483]/50" />
            <span className="text-[#9A9890]">{project.category}</span>
          </div>
          <h3 className="mt-4 text-4xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-6xl">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-xl italic text-[#D4B483] md:text-2xl">
            {project.tagline}
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm font-light leading-[1.75] text-[#9A9890]">
            {project.summary}
          </p>
          <ProjectMetaActions project={project} onSelect={() => onSelect(idx)} />
        </div>
      </div>

      {/* Full-Width Obsidian Stage */}
      <div
        data-cursor="ZOOM"
        onClick={() => onSelect(idx)}
        className="group relative overflow-hidden border border-[#F4F1EA]/[0.12] bg-[#0B0D14]"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={active.src}
            src={active.src}
            alt={`DataLens — ${active.label}`}
            loading="lazy"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.3 }}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015] md:aspect-[16/9.2]"
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#07080A]/90 via-[#07080A]/35 to-transparent p-5 md:p-7">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4B483] uppercase">
              {active.label}
            </span>
            <p className="mt-1 max-w-xl text-xs font-light text-[#E6E3DC] md:text-sm">
              {active.caption}
            </p>
          </div>
          <span className="hidden font-mono text-[10px] text-[#9A9890] uppercase sm:inline">
            Click to inspect all {project.plates.length} views
          </span>
        </div>
      </div>

      {/* Horizontal Thumbnail Filmstrip */}
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {featuredPlates.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIdx(i)}
            className={`group overflow-hidden border transition-all ${
              i === idx
                ? 'border-[#D4B483] opacity-100'
                : 'border-[#F4F1EA]/[0.08] opacity-55 hover:opacity-90'
            }`}
          >
            <img
              src={p.src}
              alt={p.label}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
            <span
              className={`block truncate border-t border-[#F4F1EA]/[0.06] px-2 py-1.5 font-mono text-[9px] tracking-[0.08em] uppercase ${
                i === idx ? 'bg-[#D4B483]/15 text-[#D4B483]' : 'bg-[#0C0E12] text-[#9A9890]'
              }`}
            >
              {p.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span
            key={t}
            className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#C8C5BD]"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/* 03. CompileX — Browser IDE Chrome Frame */
function CompileXShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const plate = project.plates[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease }}
      className="grid grid-cols-1 gap-10 border-b border-[#F4F1EA]/[0.09] pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24"
    >
      {/* Left: Styled IDE Window */}
      <div className="order-2 lg:order-1 lg:col-span-7">
        <div className="overflow-hidden border border-[#F4F1EA]/[0.14] bg-[#0D1015] shadow-2xl shadow-black/40">
          {/* Mock IDE Titlebar / Tab Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F1EA]/[0.1] bg-[#11151C] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EA]/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EA]/12" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D4B483]/50" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#9A9890]">
                <Terminal className="h-3 w-3 text-[#D4B483]" />
                compilex.workers.dev
              </span>
            </div>
            <div className="flex gap-1">
              {project.plates.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase transition-colors ${
                    idx === i
                      ? 'bg-[#D4B483] text-[#07080A] font-medium'
                      : 'text-[#9A9890] hover:bg-[#F4F1EA]/[0.06] hover:text-[#F4F1EA]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div
            data-cursor="INSPECT"
            onClick={() => onSelect(idx)}
            className="group overflow-hidden bg-white"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={plate.src}
                src={plate.src}
                alt={`CompileX — ${plate.label}`}
                loading="lazy"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.25 }}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right Narrative */}
      <div className="order-1 lg:order-2 lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#D4B483]">{project.index}</span>
          <span className="h-[1px] w-7 bg-[#D4B483]/50" />
          <span className="text-[#9A9890]">{project.category}</span>
        </div>

        <h3 className="mt-4 text-4xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#D4B483] md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm font-light leading-[1.75] text-[#9A9890]">
          {project.summary}
        </p>

        {project.supportedLanguages && (
          <div className="mt-6 flex items-center gap-3 border-y border-[#F4F1EA]/[0.08] py-3.5">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#66645E] uppercase">
              Languages
            </span>
            <div className="flex flex-wrap gap-2">
              {project.supportedLanguages.map((lang) => (
                <span
                  key={lang}
                  className="font-mono text-xs font-medium text-[#D4B483]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#C8C5BD]"
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectMetaActions project={project} onSelect={() => onSelect(idx)} />
      </div>
    </motion.article>
  );
}

/* 04. Memoir — Sanctuary Diptych with Subtle Opposing Parallax */
function MemoirShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const topY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [-14, 22]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease }}
      className="grid grid-cols-1 gap-10 border-b border-[#F4F1EA]/[0.09] pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24"
    >
      {/* Left Narrative */}
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#D4B483]">{project.index}</span>
          <span className="h-[1px] w-7 bg-[#D4B483]/50" />
          <span className="text-[#9A9890]">{project.category}</span>
        </div>

        <h3 className="mt-4 font-serif text-5xl italic tracking-[-0.015em] text-[#F4F1EA] md:text-6xl">
          {project.name}
        </h3>
        <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-[#D4B483] uppercase">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm font-light leading-[1.78] text-[#9A9890]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="border border-[#D4B483]/25 bg-[#0A1120] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#E5CFA8]"
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectMetaActions project={project} onSelect={() => onSelect(0)} />
      </div>

      {/* Right Parallax Diptych */}
      <div className="relative lg:col-span-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
          <motion.div
            style={{ y: topY }}
            onClick={() => onSelect(0)}
            data-cursor="VIEW"
            className="group overflow-hidden border border-[#D4B483]/22 bg-[#070D1B] p-1.5 sm:col-span-8"
          >
            <img
              src={project.plates[0].src}
              alt="Memoir — Home Sanctuary"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          <motion.div
            style={{ y: bottomY }}
            onClick={() => onSelect(2)}
            data-cursor="VAULT"
            className="group overflow-hidden border border-[#F4F1EA]/[0.12] bg-[#070D1B] p-1.5 sm:col-span-4 sm:mt-16"
          >
            <img
              src={project.plates[2].src}
              alt="Memoir — Windows Hello Biometric Unlock"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:aspect-[4/4]"
            />
            <p className="mt-1.5 px-1 pb-0.5 font-mono text-[9px] tracking-[0.12em] text-[#9A9890] uppercase">
              Windows Hello Lock
            </p>
          </motion.div>
        </div>
        <div
          onClick={() => onSelect(1)}
          data-cursor="EDITOR"
          className="group mt-4 hidden overflow-hidden border border-[#F4F1EA]/[0.1] bg-[#070D1B] p-1.5 sm:ml-auto sm:block sm:w-[72%]"
        >
          <img
            src={project.plates[1].src}
            alt="Memoir — Journal Writing Workspace"
            loading="lazy"
            className="aspect-[16/8.2] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <p className="mt-1.5 flex items-center justify-between px-1 pb-0.5 font-mono text-[9px] tracking-[0.12em] text-[#9A9890] uppercase">
            <span>Distraction-free Journal Editor</span>
            <span className="text-[#D4B483]">{project.plates.length} Views →</span>
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* 05. ResumeCraft — High-Contrast Paper Frame */
function ResumeCraftShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease }}
      className="grid grid-cols-1 gap-10 border-b border-[#F4F1EA]/[0.09] pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24"
    >
      <div className="order-2 lg:order-1 lg:col-span-7">
        <div
          onClick={() => onSelect(idx)}
          data-cursor="INSPECT"
          className="group relative bg-[#EAE7E0] p-4 transition-colors md:p-6"
        >
          <div className="overflow-hidden border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={project.plates[idx].src}
                src={project.plates[idx].src}
                alt={`ResumeCraft — ${project.plates[idx].label}`}
                loading="lazy"
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.25 }}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </AnimatePresence>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#3A3833] uppercase">
              Split-pane editor · Live A4 Print Engine
            </span>
            <div className="flex gap-1.5">
              {project.plates.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(i);
                  }}
                  className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors ${
                    idx === i
                      ? 'border-[#111] bg-[#111] text-[#F4F1EA]'
                      : 'border-black/20 text-[#3A3833] hover:border-black/50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#D4B483]">{project.index}</span>
          <span className="h-[1px] w-7 bg-[#D4B483]/50" />
          <span className="text-[#9A9890]">{project.category}</span>
        </div>

        <h3 className="mt-4 text-4xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#D4B483] md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm font-light leading-[1.75] text-[#9A9890]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#C8C5BD]"
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectMetaActions project={project} onSelect={() => onSelect(idx)} />
      </div>
    </motion.article>
  );
}

/* 06. DotLink — Real Mobile Screenshots + Optional Playable Concept Toggle */
function DotLinkShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [mode, setMode] = useState<'screens' | 'demo'>('screens');

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease }}
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#D4B483]">{project.index}</span>
          <span className="h-[1px] w-7 bg-[#D4B483]/50" />
          <span className="text-[#9A9890]">{project.category}</span>
          {project.status && (
            <span className="border border-[#D4B483]/35 bg-[#D4B483]/[0.08] px-2 py-0.5 text-[9px] text-[#D4B483]">
              {project.status}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-4xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#D4B483] md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm font-light leading-[1.75] text-[#9A9890]">
          {project.summary}
        </p>

        {project.highlights && (
          <div className="mt-6 grid grid-cols-2 gap-px bg-[#F4F1EA]/[0.09] p-[1px]">
            {project.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2 bg-[#0D0F13] px-3.5 py-2.5 font-mono text-[11px] text-[#E6E3DC]"
              >
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#D4B483]" />
                {h}
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#C8C5BD]"
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectMetaActions project={project} onSelect={() => onSelect(0)} />
      </div>

      <div className="lg:col-span-7">
        {/* Toggle between Real Android Screens & Interactive Demo */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setMode('screens')}
              className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                mode === 'screens'
                  ? 'border-[#D4B483] bg-[#D4B483] font-medium text-[#07080A]'
                  : 'border-[#F4F1EA]/12 text-[#9A9890] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
              }`}
            >
              App Screens ({project.plates.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('demo')}
              className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                mode === 'demo'
                  ? 'border-[#D4B483] bg-[#D4B483] font-medium text-[#07080A]'
                  : 'border-[#F4F1EA]/12 text-[#9A9890] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
              }`}
            >
              Try Mini Demo
            </button>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#66645E] uppercase sm:inline">
            Android · Flutter CustomPainter
          </span>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'screens' ? (
            <motion.div
              key="screens"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-2 gap-3 border border-[#F4F1EA]/[0.1] bg-[#0B0D11] p-4 sm:grid-cols-4"
            >
              {project.plates.map((plate, i) => (
                <button
                  key={plate.src}
                  type="button"
                  onClick={() => onSelect(i)}
                  data-cursor="VIEW"
                  className="group flex flex-col overflow-hidden border border-[#F4F1EA]/[0.1] bg-[#07080A] p-1 text-left transition-colors hover:border-[#D4B483]/60"
                >
                  <div className="overflow-hidden bg-white">
                    <img
                      src={plate.src}
                      alt={`DotLink — ${plate.label}`}
                      loading="lazy"
                      className="aspect-[9/19.5] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="block truncate px-1.5 py-2 text-center font-mono text-[9px] tracking-[0.1em] text-[#9A9890] uppercase transition-colors group-hover:text-[#D4B483]">
                    {plate.label}
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="demo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <DotLinkBoard />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative border-b border-[#F4F1EA]/[0.08] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1EA]/[0.08] pb-6 md:mb-20">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              04 / Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.035em] text-[#F4F1EA] md:text-5xl lg:text-6xl">
              Software built to{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                solve real problems.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[#9A9890]">
            Six distinct systems spanning AI/NLP pipelines, no-code analytics, browser IDEs, encrypted mobile vaults, and algorithmic games — each presented with its own interactive layout.
          </p>
        </div>

        {/* Six Bespoke Project Showcases */}
        <div className="space-y-20 lg:space-y-24">
          {PROJECTS.map((project) => {
            const open = (idx?: number) => onSelectProject(project, idx ?? 0);
            switch (project.layoutVariant) {
              case 'resumeiq':
                return <ResumeIQShowcase key={project.id} project={project} onSelect={open} />;
              case 'datalens':
                return <DataLensShowcase key={project.id} project={project} onSelect={open} />;
              case 'compilex':
                return <CompileXShowcase key={project.id} project={project} onSelect={open} />;
              case 'memoir':
                return <MemoirShowcase key={project.id} project={project} onSelect={open} />;
              case 'resumecraft':
                return <ResumeCraftShowcase key={project.id} project={project} onSelect={open} />;
              case 'dotlink':
                return <DotLinkShowcase key={project.id} project={project} onSelect={open} />;
            }
          })}
        </div>
      </div>
    </section>
  );
}
