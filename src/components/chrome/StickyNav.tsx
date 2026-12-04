'use client';

import { useEffect, useRef, useState } from 'react';
import { brand, navigation, navLinks } from '../../content/storefront';
import { useCart } from '../shop/CartProvider';

export function StickyNav() {
  const [menu, setMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { totals, isOpen, openCart } = useCart();
  useEffect(() => {
    const desktop = matchMedia('(min-width: 64rem)');
    const reset = () => { if (desktop.matches) setMenu(false); };
    desktop.addEventListener('change', reset);
    return () => desktop.removeEventListener('change', reset);
  }, []);
  return <header className="sticky-nav" onKeyDown={event => {
    if (menu && event.key === 'Escape') { setMenu(false); trigger.current?.focus(); }
  }}>
    <nav className="content nav-inner" aria-label="Main navigation">
      <a className="wordmark" href="#top" onClick={() => setMenu(false)}>{brand.name}</a>
      <button ref={trigger} className="nav-menu text-control" aria-expanded={menu && !isOpen} aria-controls="nav-links"
        onClick={() => setMenu(!menu)}>{menu && !isOpen ? navigation.close : navigation.menu}</button>
      <div id="nav-links" className="nav-links" data-expanded={menu && !isOpen}>
        {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => {
          setMenu(false);
          const heading = document.querySelector<HTMLElement>(`${href} h2`);
          heading?.setAttribute('tabindex', '-1');
          requestAnimationFrame(() => heading?.focus({ preventScroll: true }));
        }}>{label}</a>)}
      </div>
      <button className="text-control" aria-haspopup="dialog" onClick={event => {
        setMenu(false);
        openCart(event.currentTarget);
      }}>{navigation.cart(totals.count)}</button>
    </nav>
  </header>;
}
