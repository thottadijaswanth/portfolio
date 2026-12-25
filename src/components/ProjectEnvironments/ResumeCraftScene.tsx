import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const TEMPLATES = [
  { id: 'standard', label: 'A4 Standard Order', blocks: ['Summary & Core Technical Skills', 'Education & Academic Record', 'Structured Projects & Achievements'] },
  { id: 'projects-first', label: 'Projects First Order', blocks: ['Structured Projects & Achievements', 'Summary & Core Technical Skills', 'Education & Academic Record'] },
];

export const ResumeCraftScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [tplIdx, setTplIdx] = useState(0);
  const activeTpl = TEMPLATES[tplIdx];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.rc-a4-sheet',
        { scaleY: 0.9, opacity: 0.4, transformOrigin: 'top center' },
        { scaleY: 1, opacity: 1, duration: 0.46, ease: 'power2.out' },
      )
        .fromTo(
          '.rc-field',
          { x: -12, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.32, stagger: 0.08, ease: 'power2.out' },
          0.1,
        )
        .fromTo(
          '.rc-a4-block',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34, stagger: 0.12, ease: 'power2.out' },
          0.25,
        )
        .fromTo(
          '.rc-a4-seal',
          { scale: 1.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.32, ease: 'back.out(1.7)' },
          0.65,
        );
    }, rootRef);

    return () => ctx.revert();
  }, [tplIdx, reducedMotion, replayToken]);

  return (
    <div ref={rootRef}>
      <div className="env-inline-tabs" role="tablist" aria-label="ResumeCraft template section ordering">
        {TEMPLATES.map((tpl, idx) => (
          <button
            key={tpl.id}
            type="button"
            role="tab"
            aria-selected={idx === tplIdx}
            className={`env-inline-tab ${idx === tplIdx ? 'is-active' : ''}`}
            onClick={() => setTplIdx(idx)}
          >
            {tpl.label}
          </button>
        ))}
      </div>

      <div className="rc-scene" aria-label="ResumeCraft live A4 document assembly animation">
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
            {activeTpl.label}
          </div>
        </div>

        <div className="rc-a4-sheet">
          <div className="rc-a4-name">Thottadi Jaswanth</div>
          {activeTpl.blocks.map((block) => (
            <div key={block} className="rc-a4-block">
              {block}
            </div>
          ))}
          <span className="rc-a4-seal">PDF Ready</span>
        </div>
      </div>
    </div>
  );
};
