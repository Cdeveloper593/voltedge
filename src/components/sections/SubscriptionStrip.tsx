'use client';

import { useRef, useState } from 'react';
import { catalog, isProductId, productIds } from '../../content/catalog';
import { subscription } from '../../content/storefront';
import { formatUsd, unitPrice } from '../../lib/pricing';
import { cadences, type CadenceDays, type ProductId } from '../../lib/types';
import { useCart } from '../shop/CartProvider';
import { RenderFrame } from '../ui/RenderFrame';

export function SubscriptionStrip() {
  const [productId, setProductId] = useState<ProductId>('original-black');
  const [cadence, setCadence] = useState<CadenceDays>(30);
  const { dispatch, hydrated, openCart } = useCart();
  const submit = useRef<HTMLButtonElement>(null);
  const plan = { kind: 'sub', cadence } as const;

  return <section id="subscribe" className="section ink" aria-labelledby="subscribe-heading">
    <div className="content editorial-split subscription-split">
      <RenderFrame asset="pack-12.png" sizes="(min-width: 1024px) 40vw, 100vw" />
      <div className="editorial-stack">
        <h2 id="subscribe-heading">{subscription.heading}</h2>
        <p className="lead">{subscription.deck}</p>
        <form className="subscription-form" onSubmit={event => {
          event.preventDefault();
          if (!hydrated || !submit.current) return;
          dispatch({ type: 'add', productId, plan });
          openCart(submit.current);
        }}>
          <div className="subscription-field">
            <label htmlFor="subscription-pack">{subscription.pack}</label>
            <select id="subscription-pack" value={productId} onChange={event => {
              if (isProductId(event.target.value)) setProductId(event.target.value);
            }}>
              {productIds.map(id => <option key={id} value={id}>{catalog[id].name}</option>)}
            </select>
          </div>
          <fieldset>
            <legend>{subscription.cadence}</legend>
            <div className="subscription-options">
              {cadences.map(days => <label key={days}>
                <input type="radio" name="subscription-cadence" value={days} checked={days === cadence} onChange={() => setCadence(days)} />
                {subscription.days(days)}
              </label>)}
            </div>
          </fieldset>
          <div className="subscription-prices" role="status">
            <p>{subscription.once(formatUsd(catalog[productId].listCents))}</p>
            <div><p className="price">{subscription.price(formatUsd(unitPrice(productId, plan)))}</p><p>{subscription.interval(cadence)}</p></div>
          </div>
          <button ref={submit} className="store-control" aria-haspopup="dialog" disabled={!hydrated}>{subscription.add}</button>
          <p>{subscription.footnote}</p>
        </form>
      </div>
    </div>
  </section>;
}
