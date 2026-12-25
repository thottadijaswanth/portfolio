import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './MagneticButton';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', ...NAV_ITEMS.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#F4F1EA]/[0.08] bg-[#07080A]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Top scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[1.5px] w-full bg-[#D4B483]"
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[74px] md:px-10 lg:px-14">
          {/* Brand Monogram */}
          <Magnetic strength={0.18}>
            <a
              href="#hero"
              className="group flex items-center gap-3 text-[#F4F1EA]"
              aria-label="Thottadi Jaswanth home"
            >
              <span className="flex h-8 w-8 items-center justify-center border border-[#D4B483]/40 font-serif text-base italic text-[#D4B483] transition-colors group-hover:bg-[#D4B483] group-hover:text-[#07080A]">
                {PROFILE.initials}
              </span>
              <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase sm:inline">
                Jaswanth
              </span>
            </a>
          </Magnetic>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#F4F1EA]'
                      : 'text-[#9A9890] hover:text-[#F4F1EA]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3.5 bottom-1 h-[1px] bg-[#D4B483]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.2} className="hidden sm:inline-block">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-[#F4F1EA]/16 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F4F1EA] uppercase transition-all hover:border-[#D4B483] hover:bg-[#D4B483] hover:text-[#07080A]"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/16 text-[#F4F1EA] transition-colors hover:border-[#D4B483] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#07080A] px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#F4F1EA]/[0.08] border-y border-[#F4F1EA]/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  className="flex items-center justify-between py-5 text-2xl font-light text-[#F4F1EA]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#D4B483]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#D4B483] py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#07080A] uppercase"
              >
                Download Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] tracking-[0.14em] text-[#9A9890] uppercase">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
