'use client';

import Image from 'next/image';
import { useState } from 'react';
import { getRender, type RenderKey } from '../../content/media';

interface Props {
  asset: RenderKey;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  thumbnail?: boolean;
}

export function RenderFrame(props: Props) {
  return <Frame key={props.asset} {...props} />;
}

function Frame({ asset, sizes, priority, decorative, thumbnail }: Props) {
  const [failed, setFailed] = useState(false);
  const { alt, suffix, motif, available } = getRender(asset);
  const pending = !available || failed;
  const label = `Render pending: ${suffix}`;
  const redundant = thumbnail || decorative;
  const shapes = motif === 'trio' ? ['black', 'vanilla', 'mocha'] : motif === 'beans' ? ['bean', 'bean', 'bean'] : [motif];

  return <div className={thumbnail ? 'render-thumbnail' : undefined} aria-hidden={decorative || undefined}>
    <div className="render-square" data-motif={motif}
      role={pending && !redundant ? 'img' : undefined}
      aria-label={pending && !redundant ? `${label}. Placeholder for: ${alt}` : undefined}>
      {pending ? <>
        <div className="render-motif" aria-hidden="true">
          {shapes.map((shape, index) => <span key={index} data-shape={shape}>{shape === 'glass' && <><i /><i /></>}</span>)}
        </div>
        {!thumbnail && <span className="render-label" aria-hidden="true">{label}</span>}
      </> : <Image src={`/renders/${asset}`} alt={redundant ? '' : alt} fill sizes={sizes}
        priority={asset === 'can-trio-hero.png' && priority} onError={() => setFailed(true)} />}
    </div>
    {pending && thumbnail && <span className="render-label">{label}</span>}
  </div>;
}
