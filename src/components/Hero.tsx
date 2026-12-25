import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './MagneticButton';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[#F4F1EA]/[0.08] pt-24 md:pt-28"
    >
      {/* Subtle ambient radial light (very restrained, editorial) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #D4B483 0%, transparent 70%)' }}
      />

      {/* Top micro metadata bar */}
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05, ease }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/[0.08] pb-5 font-mono text-[11px] tracking-[0.16em] text-[#9A9890] uppercase"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#68B684] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#68B684]" />
            </span>
            <span className="text-[#F4F1EA]/90">{PROFILE.availability}</span>
          </div>
          <span className="hidden sm:inline">{PROFILE.location}</span>
          <span>01 / Portfolio Edition</span>
        </motion.div>
      </div>

      {/* Main Asymmetric Editorial Spread */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 py-10 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-12">
        {/* Left: Oversized Typography & CTAs */}
        <motion.div style={{ y: textY }} className="lg:col-span-7 xl:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="mb-4 font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase md:text-xs"
          >
            {PROFILE.role}
          </motion.p>

          <h1 className="text-[clamp(3.1rem,8.8vw,7.9rem)] font-medium leading-[0.91] tracking-[-0.04em] text-[#F4F1EA]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.16, ease }}
                className="block"
              >
                {PROFILE.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.26, ease }}
                className="block font-serif font-normal italic tracking-[-0.02em] text-[#D4B483]"
              >
                {PROFILE.lastName}
                <span className="font-sans not-italic text-[#F4F1EA]/40">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.42, ease }}
            className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#B5B2AA] md:mt-8 md:text-[1.08rem]"
          >
            {PROFILE.summary}
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.54, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.22}>
              <a
                href="#projects"
                data-cursor="WORK"
                className="group inline-flex items-center gap-3 bg-[#F4F1EA] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-[#07080A] uppercase transition-colors hover:bg-[#D4B483]"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.22}>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                data-cursor="PDF"
                className="group inline-flex items-center gap-2.5 border border-[#F4F1EA]/20 px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Social & Coding Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.68, ease }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#F4F1EA]/[0.08] pt-6"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              <GithubIcon className="h-3.5 w-3.5 text-[#D4B483]" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-[#D4B483]" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#D4B483]" />
              LeetCode · 250+
              <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
            <a
              href={PROFILE.socials.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              GFG · 200+
              <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Art-Directed Portrait Frame */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
          animate={ready ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' } : {}}
          transition={{ duration: 0.95, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[430px] xl:col-span-4"
        >
          {/* Editorial brass corner register marks */}
          <span aria-hidden="true" className="absolute -left-2.5 -top-2.5 h-5 w-5 border-l border-t border-[#D4B483]/70" />
          <span aria-hidden="true" className="absolute -right-2.5 -top-2.5 h-5 w-5 border-r border-t border-[#D4B483]/70" />
          <span aria-hidden="true" className="absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l border-[#D4B483]/70" />
          <span aria-hidden="true" className="absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b border-r border-[#D4B483]/70" />

          <div
            data-cursor="HELLO"
            className="group relative aspect-[4/5] w-full overflow-hidden border border-[#F4F1EA]/[0.12] bg-[#0D0F13]"
          >
            <motion.img
              style={{ scale: portraitScale }}
              src={PROFILE.portrait}
              alt="Portrait of Thottadi Jaswanth"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top grayscale-[28%] contrast-[1.04] transition-all duration-700 ease-out group-hover:grayscale-0"
            />
            {/* Soft bottom vignette so caption integrates cleanly */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080A]/90 via-[#07080A]/30 to-transparent" />
            <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between font-mono text-[10px] tracking-[0.16em] uppercase">
              <span className="text-[#F4F1EA]/90">{PROFILE.shortLocation}</span>
              <span className="text-[#D4B483]">9.2 CGPA · CSE</span>
            </div>
          </div>

          <p className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#66645E] uppercase">
            <span>FIG. 01 — PORTRAIT</span>
            <span>“{PROFILE.tagline}”</span>
          </p>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pb-6 font-mono text-[10px] tracking-[0.2em] text-[#66645E] uppercase md:px-10 lg:px-14">
        <a
          href="#about"
          className="inline-flex items-center gap-3 transition-colors hover:text-[#D4B483]"
        >
          <span className="h-[1px] w-8 bg-[#D4B483]/60" />
          Scroll to explore
        </a>
        <span>6 Selected Projects · 14 Verified Records</span>
      </div>
    </section>
  );
}
