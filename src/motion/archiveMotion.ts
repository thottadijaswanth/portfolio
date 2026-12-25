import { Variants } from 'framer-motion';

export const ARCHIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const INK_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.08,
    },
  },
};

export const INK_REVEAL_ITEM: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: ARCHIVE_EASE,
    },
  },
};

export const PORTAL_CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: index * 0.07,
      ease: ARCHIVE_EASE,
    },
  }),
};

export const PAGE_TURN_TRANSITION = {
  duration: 0.52,
  ease: ARCHIVE_EASE,
};
