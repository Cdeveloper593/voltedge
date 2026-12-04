'use client';

import { brand, footerLinks, newsletter, signup } from '../../content/storefront';
import { RenderFrame } from '../ui/RenderFrame';
import { EmailCapture } from './EmailCapture';

export function Footer() {
  return <footer id="newsletter" className="section ink">
    <div className="content editorial-stack">
      <p className="wordmark">{brand.name}</p>
      <div className="footer-layout">
        <div className="editorial-stack">
          <h2>{newsletter.heading}</h2>
          <p>{newsletter.lead}</p>
          <EmailCapture placement="footer" submitLabel={signup.join} />
        </div>
        <div className="footer-explore">
          <nav aria-label={newsletter.explore}>
            <p className="label">{newsletter.explore}</p>
            <ul>{footerLinks.map(([label, href]) => <li key={href}><a href={href} onClick={href === '#faq-contact' ? event => {
              if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              const row = document.getElementById('faq-contact');
              if (!(row instanceof HTMLDetailsElement)) return;
              row.open = true;
              requestAnimationFrame(() => row.querySelector('summary')?.focus({ preventScroll: true }));
            } : undefined}>{label}</a></li>)}</ul>
          </nav>
          <div className="footer-still-life">
            <RenderFrame asset="bag-250g.png" sizes="(min-width: 1024px) 12vw, 40vw" />
            <RenderFrame asset="beans-pile.png" sizes="(min-width: 1024px) 12vw, 40vw" />
          </div>
        </div>
      </div>
      <p className="footer-copyright">{newsletter.copyright}</p>
    </div>
  </footer>;
}
