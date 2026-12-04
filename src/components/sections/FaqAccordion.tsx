'use client';

import { useEffect } from 'react';
import { editorial, faq } from '../../content/storefront';

export function FaqAccordion() {
  useEffect(() => {
    const openFragment = () => {
      const match = faq.find(([id]) => window.location.hash === `#${id}`);
      if (!match) return;
      const row = document.getElementById(match[0]);
      if (row instanceof HTMLDetailsElement) row.open = true;
    };
    openFragment();
    window.addEventListener('hashchange', openFragment);
    return () => window.removeEventListener('hashchange', openFragment);
  }, []);

  return <section id="faq" className="section" aria-labelledby="faq-heading">
    <div className="content editorial-stack">
      <h2 id="faq-heading">{editorial.faq}</h2>
      <div className="faq-rows">
        {faq.map(([id, question, answer]) => <details key={id} id={id} name="voltedge-faq">
          <summary>{question}<span className="faq-mark" aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>;
}
