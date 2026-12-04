import { editorial } from '../../content/storefront';
import { ArtReveal } from '../ui/ArtReveal';
import { RenderFrame } from '../ui/RenderFrame';

export function CoffeeBreak() {
  return <section id="coffee-break" className="section ink" aria-labelledby="break-heading">
    <div className="content editorial-split">
      <div className="editorial-stack">
        <h2 id="break-heading">{editorial.breakHeading}</h2>
        <p className="lead">{editorial.breakLine}</p>
      </div>
      <ArtReveal><RenderFrame asset="glass-pour.png" sizes="(min-width: 1024px) 40vw, 100vw" /></ArtReveal>
    </div>
  </section>;
}
