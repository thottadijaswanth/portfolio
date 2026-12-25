import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shouldEnable = finePointer.matches && !reduced.matches;
    setEnabled(shouldEnable);

    if (!shouldEnable) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeled = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeled) {
        const val = labeled.getAttribute('data-cursor') || '';
        setLabel(val);
        setActive(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      if (interactive) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;
  const ringSize = hasLabel ? 78 : active ? 44 : 28;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform"
        style={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          borderColor: hasLabel
            ? 'rgba(212, 180, 131, 0.85)'
            : active
              ? 'rgba(212, 180, 131, 0.65)'
              : 'rgba(244, 241, 234, 0.28)',
          backgroundColor: hasLabel
            ? 'rgba(212, 180, 131, 0.94)'
            : active
              ? 'rgba(212, 180, 131, 0.08)'
              : 'transparent',
          scale: pressed ? '0.88' : '1',
        }}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#07080A] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] h-1.5 w-1.5 rounded-full bg-[#D4B483] transition-opacity duration-150 will-change-transform"
        style={{ opacity: visible && !hasLabel ? 1 : 0 }}
      />
    </>
  );
}
