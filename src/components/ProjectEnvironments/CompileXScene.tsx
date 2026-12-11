import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const CODE_LINES = [
  'import java.util.*;',
  'class Solution {',
  '  static int strStr(String h, String n) {',
  '    return h.indexOf(n);',
  '  }',
  '}',
];

const TERM_LINES = [
  'compilex:/$ javac Solution.java',
  'Compiled Solution.java successfully',
  'compilex:/$ java Solution',
  'Output: 7  |  Test Cases: 3 / 3 Passed',
];

export const CompileXScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [typedCode, setTypedCode] = useState(reducedMotion ? CODE_LINES.join('\n') : '');
  const [typedTerm, setTypedTerm] = useState(reducedMotion ? TERM_LINES.join('\n') : '');

  useEffect(() => {
    if (reducedMotion) {
      setTypedCode(CODE_LINES.join('\n'));
      setTypedTerm(TERM_LINES.join('\n'));
      return;
    }

    setTypedCode('');
    setTypedTerm('');
    ensureGsapPlugins();

    const fullCode = CODE_LINES.join('\n');
    const fullTerm = TERM_LINES.join('\n');
    let codeTimer = 0;
    let termTimer = 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cx-panel',
        { opacity: 0, y: 12, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, stagger: 0.12, ease: 'power2.out' },
      );
    }, rootRef);

    let cIdx = 0;
    const stepCode = () => {
      cIdx += 3;
      setTypedCode(fullCode.slice(0, cIdx));
      if (cIdx < fullCode.length) {
        codeTimer = window.setTimeout(stepCode, 28);
      } else {
        let tIdx = 0;
        const stepTerm = () => {
          tIdx += 3;
          setTypedTerm(fullTerm.slice(0, tIdx));
          if (tIdx < fullTerm.length) {
            termTimer = window.setTimeout(stepTerm, 26);
          }
        };
        termTimer = window.setTimeout(stepTerm, 220);
      }
    };
    codeTimer = window.setTimeout(stepCode, 320);

    return () => {
      window.clearTimeout(codeTimer);
      window.clearTimeout(termTimer);
      ctx.revert();
    };
  }, [reducedMotion, replayToken]);

  return (
    <div ref={rootRef} className="cx-scene" aria-label="CompileX live coding environment preview">
      <div className="cx-panel cx-sidebar">
        <div className="cx-panel-title">Workspace</div>
        <div className="cx-file is-active">Solution.java</div>
        <div className="cx-file">main.py</div>
        <div className="cx-file">algorithm.cpp</div>
        <div className="cx-file">tests.json</div>
      </div>

      <div className="cx-panel cx-editor">
        <div className="cx-panel-title">Monaco Editor · Java</div>
        <code>
          {typedCode}
          {!reducedMotion && <span className="cx-cursor" aria-hidden="true" />}
        </code>
      </div>

      <div className="cx-panel cx-terminal">
        <div className="cx-panel-title">Isolated Worker Terminal</div>
        <code>{typedTerm}</code>
      </div>
    </div>
  );
};
