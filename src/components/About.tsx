import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-[#F4F1EA]/[0.08] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section header */}
        <div className="mb-14 flex items-end justify-between border-b border-[#F4F1EA]/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              02 / About
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F4F1EA] md:text-5xl">
              Built on fundamentals,{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                driven by craft.
              </span>
            </h2>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.16em] text-[#66645E] uppercase md:inline">
            Profile &amp; Experience
          </span>
        </div>

        {/* Two-column editorial statement */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-7"
          >
            <p className="font-serif text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.18] tracking-[-0.015em] text-[#F4F1EA]">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-7 max-w-2xl text-base font-light leading-[1.78] text-[#9A9890] md:text-[1.06rem]">
              {PROFILE.aboutBody}
            </p>

            {/* Engineering Focus Strip */}
            <div className="mt-10 flex flex-wrap gap-2">
              {[
                'Software Development',
                'Data Structures & Algorithms',
                'Full-Stack Engineering',
                'Database Management',
                'Operating Systems',
                'Computer Networks',
                'Problem Solving',
              ].map((focus) => (
                <span
                  key={focus}
                  className="border border-[#F4F1EA]/[0.1] bg-[#0D0F13] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#C8C5BD]"
                >
                  {focus}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column: Experience & Training */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#D4B483] uppercase">
              <Briefcase className="h-3.5 w-3.5" />
              Internships &amp; Industrial Training
            </div>

            <div className="divide-y divide-[#F4F1EA]/[0.09] border-y border-[#F4F1EA]/[0.09]">
              {EXPERIENCE.map((exp) => (
                <article key={exp.organization} className="group py-6 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9A9890]">
                    <span className="text-[#D4B483]">{exp.period}</span>
                    <span className="inline-flex items-center gap-1 text-[#66645E]">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-medium text-[#F4F1EA] transition-colors group-hover:text-[#D4B483]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#C8C5BD]">{exp.organization}</p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#66645E] uppercase">
                    {exp.meta}
                  </p>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#9A9890]">
                    {exp.summary}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hairline Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mt-20 grid grid-cols-2 divide-x divide-y divide-[#F4F1EA]/[0.08] border border-[#F4F1EA]/[0.08] lg:grid-cols-4 lg:divide-y-0"
        >
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="group flex flex-col justify-between bg-[#0B0D10] p-6 transition-colors hover:bg-[#101318] md:p-8"
            >
              <span className="font-serif text-4xl italic tracking-[-0.02em] text-[#F4F1EA] tabular-nums transition-colors group-hover:text-[#D4B483] md:text-5xl">
                {metric.value}
              </span>
              <div className="mt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#F4F1EA]/90 uppercase">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#66645E]">{metric.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
