import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

interface WorkspacePreset {
  lang: 'Java' | 'Python' | 'C++' | 'C';
  file: string;
  code: string;
  terminal: string;
}

const PRESETS: WorkspacePreset[] = [
  {
    lang: 'Java',
    file: 'Solution.java',
    code: [
      'import java.util.*;',
      'class Solution {',
      '  static int strStr(String h, String n) {',
      '    return h.indexOf(n);',
      '  }',
      '}',
    ].join('\n'),
    terminal: [
      'compilex:/$ javac Solution.java && java Solution',
      'Compiled Solution.java cleanly (0 errors)',
      'Output: 7  |  Test Cases: 3 / 3 Passed',
    ].join('\n'),
  },
  {
    lang: 'Python',
    file: 'main.py',
    code: [
      'def two_sum(nums, target):',
      '  seen = {}',
      '  for i, n in enumerate(nums):',
      '    if target - n in seen:',
      '      return [seen[target - n], i]',
      '    seen[n] = i',
    ].join('\n'),
    terminal: [
      'compilex:/$ python3 main.py',
      'Running 4 stdin/stdout test cases...',
      'Output: [0, 1]  |  Test Cases: 4 / 4 Passed',
    ].join('\n'),
  },
  {
    lang: 'C++',
    file: 'algorithm.cpp',
    code: [
      '#include <iostream>',
      'using namespace std;',
      'int main() {',
      '  long long sum = (10LL * 11) / 2;',
      '  cout << sum << endl;',
      '}',
    ].join('\n'),
    terminal: [
      'compilex:/$ g++ -O2 algorithm.cpp -o app && ./app',
      'Output: 55  |  Test Cases: 3 / 3 Passed',
    ].join('\n'),
  },
  {
    lang: 'C',
    file: 'kernel.c',
    code: [
      '#include <stdio.h>',
      'int main(void) {',
      '  int arr[] = {2, 4, 6, 8};',
      '  printf("Max=%d\\n", arr[3]);',
      '  return 0;',
      '}',
    ].join('\n'),
    terminal: [
      'compilex:/$ gcc kernel.c -o kernel && ./kernel',
      'Output: Max=8  |  Test Cases: 2 / 2 Passed',
    ].join('\n'),
  },
];

export const CompileXScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const preset = PRESETS[activeIdx] || PRESETS[0];

  const [typedCode, setTypedCode] = useState(reducedMotion ? preset.code : '');
  const [typedTerm, setTypedTerm] = useState(reducedMotion ? preset.terminal : '');

  useEffect(() => {
    if (reducedMotion) {
      setTypedCode(preset.code);
      setTypedTerm(preset.terminal);
      return;
    }

    setTypedCode('');
    setTypedTerm('');
    ensureGsapPlugins();

    let codeTimer = 0;
    let termTimer = 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cx-panel',
        { opacity: 0.4, y: 8, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.34, stagger: 0.08, ease: 'power2.out' },
      );
    }, rootRef);

    let cIdx = 0;
    const stepCode = () => {
      cIdx += 4;
      setTypedCode(preset.code.slice(0, cIdx));
      if (cIdx < preset.code.length) {
        codeTimer = window.setTimeout(stepCode, 22);
      } else {
        let tIdx = 0;
        const stepTerm = () => {
          tIdx += 4;
          setTypedTerm(preset.terminal.slice(0, tIdx));
          if (tIdx < preset.terminal.length) {
            termTimer = window.setTimeout(stepTerm, 20);
          }
        };
        termTimer = window.setTimeout(stepTerm, 160);
      }
    };
    codeTimer = window.setTimeout(stepCode, 200);

    return () => {
      window.clearTimeout(codeTimer);
      window.clearTimeout(termTimer);
      ctx.revert();
    };
  }, [preset.code, preset.terminal, reducedMotion, replayToken]);

  return (
    <div ref={rootRef} className="cx-scene" aria-label="CompileX interactive coding environment preview">
      <div className="cx-panel cx-sidebar" role="tablist" aria-label="Workspace files">
        <div className="cx-panel-title">Workspace Files</div>
        {PRESETS.map((item, idx) => (
          <button
            key={item.file}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`cx-file ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            {item.file}
          </button>
        ))}
      </div>

      <div className="cx-panel cx-editor">
        <div className="cx-panel-title">Monaco Editor · {preset.lang}</div>
        <code>
          {typedCode}
          {!reducedMotion && <span className="cx-cursor" aria-hidden="true" />}
        </code>
      </div>

      <div className="cx-panel cx-terminal">
        <div className="cx-panel-title">Isolated Worker Terminal &amp; Test Cases</div>
        <code>{typedTerm}</code>
      </div>
    </div>
  );
};
