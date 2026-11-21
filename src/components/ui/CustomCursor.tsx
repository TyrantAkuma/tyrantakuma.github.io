'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Check if device has fine pointer (mouse/trackpad), not touch
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    requestAnimationFrame(() => setIsPointerDevice(hasFinePointer));

    if (!hasFinePointer || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Check if target is interactive
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.closest('a') ||
          target.closest('button') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  if (!isPointerDevice || prefersReducedMotion) return null;

  return (
    <>
      {/* INNER DOT */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-[#F1F1F1] rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${
            isHovered ? 0.5 : 1
          })`,
        }}
      />
      {/* OUTER RING */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out border ${
          isHovered
            ? 'w-10 h-10 border-[#F1F1F1] bg-[#F1F1F1]/10'
            : 'w-6 h-6 border-[#858585]/40'
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        }}
      />
    </>
  );
}
