'use client';

import { useRef, useState } from 'react';
import { signup } from '../../content/storefront';
import { useCart } from '../shop/CartProvider';

export function EmailCapture({ placement, submitLabel }: { placement: 'bar' | 'footer'; submitLabel: string }) {
  const { hydrated, snapshot, dispatch } = useCart();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const id = `${placement}-signup`;
  return <form id={id} noValidate className="signup-form" onSubmit={event => {
    event.preventDefault();
    const address = email.trim();
    const message = !address ? signup.blank : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? signup.invalid : '';
    setError(message);
    if (message) { field.current?.focus(); return; }
    if (!snapshot.offerClaimed) dispatch({ type: 'claim-offer' });
    setEmail('');
    setSubmitted(true);
  }}>
    <label htmlFor={`${id}-email`}>{signup.field}</label>
    <div className="control-row">
      <input ref={field} autoFocus={placement === 'bar'} id={`${id}-email`} type="email" autoComplete="email" value={email}
        aria-invalid={!!error} aria-describedby={`${id}-helper${error ? ` ${id}-error` : ''}`}
        onChange={event => { setEmail(event.target.value); setError(''); setSubmitted(false); }} />
      <button className="store-control" disabled={!hydrated}>{submitLabel}</button>
    </div>
    <p id={`${id}-helper`}>{signup.helper}</p>
    <p id={`${id}-error`} role="alert">{error}</p>
    {!submitted && snapshot.offerClaimed && <><p><strong>{signup.success}</strong></p><p>{signup.ready}</p></>}
    <div role="status">{submitted && <><p><strong>{signup.success}</strong></p><p>{signup.ready}</p></>}</div>
  </form>;
}
