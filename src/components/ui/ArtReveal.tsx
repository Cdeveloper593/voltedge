'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function ArtReveal({ children }: { children: ReactNode }) {
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = art.current;
    if (!element || typeof IntersectionObserver === 'undefined' || typeof element.animate !== 'function') return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= .2)) return;
      observer.disconnect();
      if (!motion.matches) animation = element.animate(
        [{ transform: 'translateY(8px)' }, { transform: 'translateY(0)' }],
        { duration: 240, easing: 'ease-out' },
      );
    }, { threshold: .2 });
    const respectMotion = () => { if (motion.matches) animation?.cancel(); };
    motion.addEventListener('change', respectMotion);
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
      motion.removeEventListener('change', respectMotion);
    };
  }, []);

  return <div ref={art}>{children}</div>;
}
