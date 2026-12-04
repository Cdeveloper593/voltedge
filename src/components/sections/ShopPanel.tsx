'use client';

import { useState } from 'react';
import { catalog, flavourIds } from '../../content/catalog';
import { shop } from '../../content/storefront';
import { formatUsd } from '../../lib/pricing';
import type { FlavourId, ProductId } from '../../lib/types';
import { useCart } from '../shop/CartProvider';
import { FlavourSwitcher } from '../shop/FlavourSwitcher';
import { RenderFrame } from '../ui/RenderFrame';

const variety = catalog['variety-pack'];

export function ShopPanel() {
  const [selection, setSelection] = useState<{ current: FlavourId; previous?: FlavourId }>({ current: flavourIds[0] });
  const { current, previous } = selection;
  const active = catalog[current];
  const { dispatch, hydrated, openCart } = useCart();
  const add = (productId: ProductId, opener: HTMLElement) => {
    dispatch({ type: 'add', productId, plan: { kind: 'once' } });
    openCart(opener);
  };
  return <section id="shop" tabIndex={-1} className="section ink" aria-labelledby="shop-heading">
    <div className="content space-y-8">
      <h2 id="shop-heading">{shop.heading}</h2>
      <div className="shop-card">
        <div className="shop-stage">
          {flavourIds.map(id => <div key={id} hidden={id !== current && id !== previous}
            className={`shop-layer${id === previous ? ' shop-out' : id === current && previous ? ' shop-in' : ''}`}
            data-accent={catalog[id].accent} aria-hidden={id !== current || undefined}>
            <RenderFrame asset={catalog[id].render} sizes="(min-width: 768px) 46vw, 90vw" />
          </div>)}
        </div>
        <div className="buy-panel">
          <FlavourSwitcher value={current} onChange={next => setSelection(value => ({ current: next, previous: value.current }))} />
          <div className="flavour-details">
            {flavourIds.map(id => <div key={id} className="space-y-2" data-active={id === current} aria-hidden={id !== current}>
              <h3>{catalog[id].name}</h3><p>{catalog[id].tastingNote}</p>
            </div>)}
          </div>
          <div className="control-row label"><span>{active.imprint}</span><span>{shop.dairyFree}</span></div>
          <p className="price">{formatUsd(active.listCents)} / 12-pack</p>
          <button className="store-control" disabled={!hydrated} aria-haspopup="dialog" onClick={event => add(current, event.currentTarget)}>{shop.add}</button>
        </div>
      </div>
      <div className="variety-row">
        <div className="space-y-2"><h3>{variety.name}</h3><p>{variety.tastingNote}</p><p className="label">{variety.imprint}</p></div>
        <p className="price">{formatUsd(variety.listCents)} / 12-pack</p>
        <button className="store-control" disabled={!hydrated} aria-haspopup="dialog" onClick={event => add(variety.id, event.currentTarget)}>{shop.addVariety}</button>
      </div>
    </div>
  </section>;
}
