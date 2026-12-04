'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { catalog } from '../../content/catalog';
import { drawer } from '../../content/storefront';
import { lineKey, maxQuantity } from '../../lib/cart';
import { formatUsd, unitPrice } from '../../lib/pricing';
import type { LineKey } from '../../lib/types';
import { RenderFrame } from '../ui/RenderFrame';
import { useCart } from './CartProvider';

export function CartDrawer() {
  const { isOpen, closeCart, opener, totals, snapshot, dispatch } = useCart();
  const { lines, offerClaimed } = snapshot;
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const emptyLink = useRef<HTMLAnchorElement>(null);
  const shopAfterClose = useRef(false);
  const backdropPress = useRef(false);
  const rowFocus = useRef<number | null>(null);
  const [previewFor, setPreviewFor] = useState<typeof snapshot | null>(null);
  const [announcement, setAnnouncement] = useState('');

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!isOpen || !modal) return;
    const { scrollX, scrollY } = window;
    document.documentElement.classList.add('cart-scroll-lock');
    document.body.style.setProperty('--cart-scroll-top', `${-scrollY}px`);
    modal.showModal();
    modal.scrollTop = 0;
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      modal.close();
      document.documentElement.classList.remove('cart-scroll-lock');
      document.body.style.removeProperty('--cart-scroll-top');
      window.scrollTo(scrollX, scrollY);
      if (shopAfterClose.current) {
        shopAfterClose.current = false;
        const shop = document.getElementById('shop');
        shop?.focus({ preventScroll: true });
        shop?.scrollIntoView();
      } else {
        const trigger = opener.current;
        const fallback = document.querySelector<HTMLElement>('.sticky-nav [aria-haspopup="dialog"]');
        (trigger?.getClientRects().length ? trigger : fallback)?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, opener]);

  useLayoutEffect(() => {
    if (rowFocus.current === null) return;
    const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>('[data-remove-line]');
    const target = buttons?.length ? buttons[Math.min(rowFocus.current, buttons.length - 1)] : emptyLink.current;
    (target ?? closeButton.current)?.focus();
    rowFocus.current = null;
  }, [lines]);

  const dismiss = (toShop = false) => {
    shopAfterClose.current = toShop;
    backdropPress.current = false;
    setPreviewFor(null);
    setAnnouncement('');
    closeCart();
  };

  function edit(type: 'decrement' | 'increment' | 'remove', key: LineKey, index: number, label: string, button: HTMLButtonElement) {
    const { quantity } = lines[index];
    setPreviewFor(null);
    if (type === 'remove') {
      if (button.closest('li')?.contains(document.activeElement)) rowFocus.current = index;
      setAnnouncement(`${label} removed.`);
    } else {
      const next = quantity + (type === 'increment' ? 1 : -1);
      if (next === 1 || next === maxQuantity) {
        button.closest('li')?.querySelector<HTMLButtonElement>(next === 1 ? '[data-increase]' : '[data-decrease]')?.focus();
      }
      setAnnouncement(`${label}: ${next} ${next === 1 ? 'pack' : 'packs'}.${next === maxQuantity ? ` ${drawer.limit}` : ''}`);
    }
    dispatch({ type, key });
  }

  return <dialog ref={dialog} className="cart-drawer" aria-labelledby="cart-heading" aria-modal="true"
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onPointerDown={event => { backdropPress.current = event.target === event.currentTarget; }}
    onClick={event => {
      if (backdropPress.current && event.target === event.currentTarget) dismiss();
      backdropPress.current = false;
    }}
    onKeyDown={event => {
      if (event.key !== 'Tab') return;
      const stops = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]'));
      const first = stops[0];
      const last = stops.at(-1);
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }}>
    <div className="cart-surface">
      <header className="cart-header"><h2 id="cart-heading">{drawer.heading}</h2>
        <button ref={closeButton} className="text-control" onClick={() => dismiss()}>{drawer.close}</button>
      </header>
      <p className="sr-only" role="status">{announcement}</p>
      {!lines.length ? <div className="space-y-4">
        <p><strong>{drawer.empty}</strong></p><p>{drawer.prompt}</p>
        <a ref={emptyLink} className="store-control" href="#shop" onClick={event => { event.preventDefault(); dismiss(true); }}>{drawer.shop}</a>
      </div> : <>
        <ul className="cart-lines">
          {lines.map((line, index) => {
            const key = lineKey(line);
            const product = catalog[line.productId];
            const plan = line.plan.kind === 'once' ? drawer.once : drawer.interval(line.plan.cadence);
            const label = `${product.name}, ${plan}`;
            const cents = unitPrice(line.productId, line.plan, offerClaimed);
            return <li key={key} className="cart-line space-y-2">
              <div className="cart-product">
                <div aria-hidden="true"><RenderFrame asset={product.render} sizes="64px" decorative /></div>
                <div><h3>{product.name}</h3><p className="label">{product.imprint} · {plan}</p><p>{drawer.price(formatUsd(cents))}</p></div>
              </div>
              <div className="cart-line-controls">
                <div className="cart-quantity">
                  <button className="store-control" data-decrease aria-label={`${drawer.decrease}: ${label}`} disabled={line.quantity <= 1}
                    onClick={event => edit('decrement', key, index, label, event.currentTarget)}>−</button>
                  <span aria-label={`Quantity: ${line.quantity}`}>{line.quantity}</span>
                  <button className="store-control" data-increase aria-label={`${drawer.increase}: ${label}`} disabled={line.quantity >= maxQuantity}
                    onClick={event => edit('increment', key, index, label, event.currentTarget)}>+</button>
                </div>
                <button className="text-control" data-remove-line aria-label={`${drawer.remove}: ${label}`}
                  onClick={event => edit('remove', key, index, label, event.currentTarget)}>{drawer.remove}</button>
                <strong className="price cart-line-total" aria-label={`Line total: ${formatUsd(cents * line.quantity)}`}>{formatUsd(cents * line.quantity)}</strong>
              </div>
              {line.quantity >= maxQuantity && <p>{drawer.limit}</p>}
            </li>;
          })}
        </ul>
        <dl className="cart-receipt">
          <div><dt>{drawer.list}</dt><dd>{formatUsd(totals.listSubtotal)}</dd></div>
          {totals.subscriptionSavings > 0 && <div><dt>{drawer.subscriptionSavings}</dt><dd>−{formatUsd(totals.subscriptionSavings)}</dd></div>}
          {totals.firstOrderSavings > 0 && <div><dt>{drawer.welcomeSavings}</dt><dd>−{formatUsd(totals.firstOrderSavings)}</dd></div>}
          <div className="cart-subtotal"><dt>{drawer.subtotal}</dt><dd>{formatUsd(totals.subtotal)}</dd></div>
        </dl>
        <div className="space-y-2"><p>{drawer.shipping}</p>{lines.some(line => line.plan.kind === 'sub') && <p>{drawer.subscriptionShipping}</p>}</div>
        <div className="control-row">
          <button className="store-control" onClick={() => dismiss()}>{drawer.continue}</button>
          <button className="store-control cart-preview" onClick={() => setPreviewFor(snapshot)}>{drawer.preview}</button>
        </div>
        <p role="status">{previewFor === snapshot ? drawer.confirmation : ''}</p>
      </>}
    </div>
  </dialog>;
}
