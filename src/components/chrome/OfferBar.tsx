'use client';

import { useState } from 'react';
import { signup } from '../../content/storefront';
import { EmailCapture } from './EmailCapture';

export function OfferBar() {
  const [expanded, setExpanded] = useState(false);
  return <section id="top" aria-label={signup.offer} className="ink offer-bar">
    <div className="content">
      <div className="offer-line"><p>{signup.offer}</p><button type="button" className="text-control" aria-expanded={expanded}
        aria-controls={expanded ? 'bar-signup' : undefined} onClick={() => setExpanded(!expanded)}>{expanded ? signup.close : signup.open}</button></div>
      {expanded && <EmailCapture placement="bar" submitLabel={signup.claim} />}
    </div>
  </section>;
}
