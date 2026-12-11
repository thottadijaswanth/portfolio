import React, { useEffect, useRef } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

export const ResumeCraftScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.rc-a4-sheet',
        { scaleY: 0.84, opacity: 0, transformOrigin: 'top center' },
        { scaleY: 1, opacity: 1, duration: 0.52, ease: 'power2.out' },
      )
        .fromTo(
          '.rc-field',
          { x: -14, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, stagger: 0.1, ease: 'power2.out' },
          0.15,
        )
        .fromTo(
          '.rc-a4-block',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.14, ease: 'power2.out' },
          0.35,
        )
        .fromTo(
          '.rc-a4-seal',
          { scale: 1.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.7)' },
          0.88,
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, replayToken]);

  return (
    <div ref={rootRef} className="rc-scene" aria-label="ResumeCraft live A4 document assembly animation">
      <div className="rc-form-mock">
        <div className="rc-field">
          <span>Personal Info</span>
          Thottadi Jaswanth · Visakhapatnam
        </div>
        <div className="rc-field">
          <span>Education</span>
          B.Tech CSE · ANITS
        </div>
        <div className="rc-field">
          <span>Template</span>
          Single-Page A4 Layout
        </div>
      </div>

      <div className="rc-a4-sheet">
        <div className="rc-a4-name">Thottadi Jaswanth</div>
        <div className="rc-a4-block">Summary &amp; Core Technical Skills</div>
        <div className="rc-a4-block">Education &amp; Academic Record</div>
        <div className="rc-a4-block">Structured Projects &amp; Achievements</div>
        <span className="rc-a4-seal">PDF Ready</span>
      </div>
    </div>
  );
};
