import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 880;
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[150] flex flex-col justify-between bg-[#07080A] px-6 py-8 md:px-12 md:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#9A9890] uppercase">
            <span>{PROFILE.name}</span>
            <span>Portfolio · 2026</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="max-w-md">
              <p className="font-serif text-3xl italic text-[#D4B483] md:text-5xl">
                Engineering with precision.
              </p>
              <div className="mt-5 h-[1px] w-56 overflow-hidden bg-[#F4F1EA]/15 md:w-72">
                <div
                  className="h-full bg-[#D4B483] transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <span className="font-mono text-5xl font-light tracking-tight text-[#F4F1EA] tabular-nums md:text-8xl">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
