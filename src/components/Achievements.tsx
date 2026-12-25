import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Award, Code2, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS_HIGHLIGHTS,
  COMPETITIVE_PROGRAMMING,
} from '../data/portfolio';
import { Magnetic } from './MagneticButton';

interface AchievementsProps {
  onOpenCertificate: (certificateId: string) => void;
}

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * target));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Achievements({ onOpenCertificate }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="relative border-b border-[#F4F1EA]/[0.08] bg-[#0A0C0F] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1EA]/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              05 / Recognition &amp; Problem Solving
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F4F1EA] md:text-5xl">
              Milestones &amp;{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                competitive rigor.
              </span>
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9A9890] uppercase">
            <Trophy className="h-3.5 w-3.5 text-[#D4B483]" />
            Verified Achievements
          </span>
        </div>

        {/* Highlight Achievements Rows */}
        <div className="divide-y divide-[#F4F1EA]/[0.09] border-y border-[#F4F1EA]/[0.09]">
          {ACHIEVEMENTS_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease }}
              className="group grid grid-cols-1 items-center gap-6 py-8 transition-colors hover:bg-[#101318]/60 md:grid-cols-12 md:px-5 md:py-10"
            >
              <div className="md:col-span-6">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#9A9890] uppercase">
                  <span className="text-[#D4B483]">{item.index}</span>
                  <span className="h-[1px] w-6 bg-[#F4F1EA]/20" />
                  <span>{item.eyebrow}</span>
                </div>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#F4F1EA] transition-colors group-hover:text-[#D4B483] md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-[#9A9890]">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-4 md:text-right">
                <p className="font-serif text-4xl italic tracking-[-0.02em] text-[#D4B483] md:text-5xl">
                  {item.metric}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase">
                  {item.metricLabel}
                </p>
              </div>

              <div className="md:col-span-2 md:flex md:justify-end">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(item.certificateId)}
                    data-cursor="PROOF"
                    className="inline-flex items-center gap-2 border border-[#F4F1EA]/18 px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:bg-[#D4B483] hover:text-[#07080A]"
                  >
                    <Award className="h-3.5 w-3.5" />
                    Certificate
                  </button>
                </Magnetic>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Competitive Programming Ledger */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-[#D4B483] uppercase">
              <Code2 className="h-4 w-4" />
              Competitive Programming
            </div>
            <span className="font-mono text-[11px] text-[#66645E]">
              450+ Combined Problems Solved
            </span>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[#F4F1EA]/[0.09] p-[1px] md:grid-cols-2">
            {COMPETITIVE_PROGRAMMING.map((cp, idx) => (
              <motion.a
                key={cp.platform}
                href={cp.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PROFILE"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease }}
                className="group flex flex-col justify-between bg-[#0C0E12] p-8 transition-colors duration-300 hover:bg-[#12151B] md:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#9A9890] uppercase">
                      {cp.platform}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#66645E]">
                      @{cp.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#66645E] transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#D4B483]" />
                </div>

                <div className="mt-10 flex items-baseline gap-4">
                  <span className="font-serif text-6xl italic leading-none text-[#F4F1EA] transition-colors group-hover:text-[#D4B483] md:text-7xl">
                    <AnimatedNumber target={cp.count} suffix={cp.suffix} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#9A9890] uppercase">
                    {cp.label}
                  </span>
                </div>

                <p className="mt-6 border-t border-[#F4F1EA]/[0.08] pt-5 text-sm font-light text-[#9A9890]">
                  {cp.focus}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
