import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const [activeGroup, setActiveGroup] = useState(SKILL_GROUPS[0].id);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const current = SKILL_GROUPS.find((g) => g.id === activeGroup) ?? SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      className="relative border-b border-[#F4F1EA]/[0.08] bg-[#0A0C0F] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1EA]/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              03 / Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F4F1EA] md:text-5xl">
              Tools of the{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                discipline.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[#9A9890]">
            Every language, concept, and framework listed here is backed by shipped projects, coursework, or verified credentials.
          </p>
        </div>

        {/* Interactive Category Tabs + Matrix */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Category selector */}
          <div className="flex flex-col divide-y divide-[#F4F1EA]/[0.08] border-y border-[#F4F1EA]/[0.08] lg:col-span-4">
            {SKILL_GROUPS.map((group) => {
              const isSelected = group.id === activeGroup;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setActiveGroup(group.id);
                    setHoveredSkill(null);
                  }}
                  className="group relative flex w-full items-start justify-between gap-4 py-6 text-left transition-colors"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute -left-5 top-0 hidden h-full w-[2px] bg-[#D4B483] lg:block"
                    />
                  )}
                  <div>
                    <span
                      className={`font-mono text-[11px] tracking-[0.18em] ${
                        isSelected ? 'text-[#D4B483]' : 'text-[#66645E]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <h3
                      className={`mt-1.5 text-xl font-medium tracking-[-0.02em] transition-colors ${
                        isSelected
                          ? 'text-[#F4F1EA]'
                          : 'text-[#9A9890] group-hover:text-[#F4F1EA]'
                      }`}
                    >
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-light leading-relaxed text-[#66645E]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span
                    className={`mt-1 font-mono text-xs ${
                      isSelected ? 'text-[#D4B483]' : 'text-[#66645E]'
                    }`}
                  >
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Skill Index Grid */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="grid grid-cols-1 gap-px bg-[#F4F1EA]/[0.08] p-[1px] sm:grid-cols-2"
              >
                {current.items.map((skill, idx) => {
                  const isHovered = hoveredSkill === skill.name;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.35, ease }}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`group relative flex min-h-[126px] flex-col justify-between p-6 transition-colors duration-300 ${
                        isHovered ? 'bg-[#13161C]' : 'bg-[#0C0E12]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-[1.08rem] font-medium tracking-[-0.015em] text-[#F4F1EA] transition-colors group-hover:text-[#D4B483]">
                          {skill.name}
                        </h4>
                        <span className="font-mono text-[10px] text-[#66645E] tabular-nums">
                          {current.index}.{idx + 1}
                        </span>
                      </div>
                      <p className="mt-4 text-xs font-light leading-relaxed text-[#9A9890] transition-colors group-hover:text-[#D4CFC5]">
                        {skill.context}
                      </p>
                      <span
                        className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#D4B483] transition-transform duration-300 origin-left ${
                          isHovered ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Full compact overview bar for quick recruiter scanning */}
            <div className="mt-8 border border-[#F4F1EA]/[0.08] bg-[#0D0F13] p-5">
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#66645E] uppercase">
                At a glance — All verified categories
              </p>
              <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.id}>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#D4B483] uppercase">
                      {g.title}
                    </p>
                    <p className="mt-1.5 font-light leading-relaxed text-[#9A9890]">
                      {g.items.map((i) => i.name).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
