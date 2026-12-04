import { benefits, editorial } from '../../content/storefront';
import { ArtReveal } from '../ui/ArtReveal';
import { RenderFrame } from '../ui/RenderFrame';

const icons = [
  'M16 3C13 9 7 13 7 20a9 9 0 0 0 18 0c0-7-6-11-9-17ZM13 24c-2-2-2-5 0-8',
  'M3 23h7v-8h6v5h6V9h7',
  'M19 12a7 7 0 0 0-10 0l-3 3a7 7 0 0 0 10 10l3-3M13 20a7 7 0 0 0 10 0l3-3A7 7 0 0 0 16 7l-3 3',
  'M16 28V17M16 19C7 19 3 14 3 6c9 0 13 5 13 13ZM16 22c0-9 5-13 13-13 0 8-5 13-13 13Z',
];

export function BenefitsGrid() {
  return <section id="why-voltedge" className="section" aria-labelledby="benefits-heading">
    <div className="content editorial-stack">
      <div className="benefits-heading">
        <h2 id="benefits-heading">{editorial.benefits}</h2>
        <ArtReveal><RenderFrame asset="bean-macro.png" sizes="(min-width: 768px) 224px, 40vw" /></ArtReveal>
      </div>
      <div className="benefits-grid">
        {benefits.map(([name, copy], index) => <article key={name}>
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[index]} />
          </svg>
          <h3>{name}</h3><p>{copy}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
