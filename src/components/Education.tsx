import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function Education() {
  return (
    <section
      id="education"
      className="relative border-b border-[#F4F1EA]/[0.08] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1EA]/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              06 / Education
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F4F1EA] md:text-5xl">
              Academic{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                lineage.
              </span>
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9A9890] uppercase">
            <GraduationCap className="h-3.5 w-3.5 text-[#D4B483]" />
            2021 — 2028
          </span>
        </div>

        {/* Hairline timeline */}
        <div className="relative space-y-0 divide-y divide-[#F4F1EA]/[0.09] border-y border-[#F4F1EA]/[0.09]">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease }}
              className="group grid grid-cols-1 items-baseline gap-6 py-9 transition-colors hover:bg-[#0D0F13]/70 md:grid-cols-12 md:px-5 md:py-11"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs tracking-[0.16em] text-[#D4B483]">
                  {edu.period}
                </span>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#66645E] md:flex">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {edu.location}
                </p>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#F4F1EA] transition-colors group-hover:text-[#D4B483] md:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm font-light text-[#C8C5BD] md:text-base">
                  {edu.institution}
                </p>
                <p className="mt-3 font-mono text-[11px] text-[#66645E]">
                  {edu.highlight}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="inline-block border border-[#D4B483]/35 bg-[#D4B483]/[0.07] px-4 py-1.5 font-mono text-sm font-medium text-[#D4B483] tabular-nums">
                  {edu.score}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
