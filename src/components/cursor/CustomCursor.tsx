'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const INTERACTIVE = 'a[href], button, [role="button"], summary, label, select, input[type="checkbox"], input[type="radio"]';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]), textarea';

/**
 * Brand cursor: a dark disc with a gradient "T", the first letter of the TW logo.
 * - Enabled only for fine pointers (mouse/trackpad) on wide screens, and never with reduced motion.
 * - Position is applied with requestAnimationFrame; the element ignores pointer events,
 *   so it can never block clicks or text selection.
 * - The native cursor is hidden only after this component has mounted successfully.
 */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const wrap = wrapRef.current;
    const body = bodyRef.current;
    if (reduce || !query.matches || !wrap || !body) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let frame = 0;
    let visible = false;

    const tick = () => {
      current.x += (target.x - current.x) * 0.28;
      current.y += (target.y - current.y) * 0.28;
      wrap.style.transform = `translate3d(${current.x - 20}px, ${current.y - 20}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const setState = (el: Element | null) => {
      const text = el?.closest(TEXT_FIELD);
      const link = el?.closest(INTERACTIVE);
      const card = el?.closest('[data-cursor="card"]');
      body.dataset.state = text ? 'text' : link ? 'link' : card ? 'card' : 'idle';
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        current.x = e.clientX;
        current.y = e.clientY;
        wrap.style.opacity = '1';
      }
      setState(e.target as Element);
    };
    const onDown = () => { body.dataset.pressed = 'true'; };
    const onUp = () => { body.dataset.pressed = 'false'; };
    const onLeave = () => { visible = false; wrap.style.opacity = '0'; };

    document.documentElement.classList.add('has-t-cursor');
    frame = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-t-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [reduce]);

  return (
    <div ref={wrapRef} aria-hidden="true" data-testid="t-cursor" className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-10 w-10 opacity-0 transition-opacity duration-200 lg:block">
      <div ref={bodyRef} data-state="idle" data-pressed="false" className="t-cursor-body h-full w-full">
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <defs>
            <linearGradient id="t-cursor-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#12D8F5" />
              <stop offset=".55" stopColor="#087BFF" />
              <stop offset="1" stopColor="#792BFF" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="17" fill="#050914" fillOpacity=".92" stroke="url(#t-cursor-g)" strokeWidth="2" />
          {/* The "T" is the same stroke shape as the T in the TW logo. */}
          <path d="M11.5 12.5h17M20 12.5v16" fill="none" stroke="url(#t-cursor-g)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
