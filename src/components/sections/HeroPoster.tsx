import { pack } from '../../content/catalog';
import { hero } from '../../content/storefront';
import { Marquee } from '../ui/Marquee';
import { RenderFrame } from '../ui/RenderFrame';

export function HeroPoster() {
  return <section aria-labelledby="hero-heading">
    <div className="content hero-poster">
      <p className="label hero-eyebrow">{hero.eyebrow}</p>
      <h1 id="hero-heading"><span>{hero.headline[0]}</span>{' '}<span>{hero.headline[1]}</span></h1>
      <div className="hero-art"><RenderFrame asset="can-trio-hero.png" sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw" priority /></div>
      <div className="hero-deck"><p className="lead">{hero.deck}</p><a className="store-control" href="#shop">{hero.cta}</a></div>
      <p className="label hero-imprint">{pack.imprint}</p>
    </div>
    <Marquee text={hero.marquee} duration={28} />
  </section>;
}
