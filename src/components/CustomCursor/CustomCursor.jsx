import { useEffect, useRef } from 'react';
import './CustomCursor.css';

export default function CustomCursor({ isFaceActive = false }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = null;
    let visible = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        cursorEl.classList.add('custom-cursor--visible');
      }

      const target = e.target;
      const isInteractive = Boolean(target?.closest?.('a, button, [role="button"], input, textarea'));
      cursorEl.classList.toggle('custom-cursor--hover', isInteractive);

      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleLeave = () => {
      visible = false;
      cursorEl.classList.remove('custom-cursor--visible');
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;
    cursorEl.classList.toggle('custom-cursor--face', isFaceActive);
  }, [isFaceActive]);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <div className="custom-cursor__ring" />
      <div className="custom-cursor__dot" />
    </div>
  );
}
