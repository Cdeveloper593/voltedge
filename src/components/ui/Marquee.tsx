'use client';

import { useEffect, useRef, useState } from 'react';
import { hero } from '../../content/storefront';

export function Marquee({ text, duration }: { text: string; duration: number }) {
  const strip = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting)) : null;
    if (strip.current) observer?.observe(strip.current);
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);
  return <div ref={strip} className="ink marquee">
    <p className="marquee-phrase label">{text}</p>
    <div className="marquee-window" aria-hidden="true"><div className="marquee-track label" style={{
      animationDuration: `${duration}s`, animationPlayState: paused || !visible || !onScreen ? 'paused' : 'running',
    }}>
      {[0, 1].map(group => <div className="marquee-group" key={group}>
        {Array.from({ length: 8 }, (_, index) => <span key={index}>{text}</span>)}
      </div>)}
    </div></div>
    <button type="button" className="text-control marquee-control" onClick={() => setPaused(!paused)}>{paused ? hero.play : hero.pause}</button>
  </div>;
}
