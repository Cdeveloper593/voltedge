import availability from '../generated/render-manifest.json';

export type RenderKey = keyof typeof availability;
type Motif = 'black' | 'vanilla' | 'mocha' | 'trio' | 'glass' | 'beans' | 'bean' | 'bag' | 'carton';

export interface RenderEntry {
  alt: string;
  suffix: string;
  motif: Motif;
  ratio: number;
  available: boolean;
}

const definitions = {
  'can-black.png': ['Matte black VOLTEDGE Original Black can with a red label stripe.', 'Original Black', 'black'],
  'can-vanilla.png': ['Cream VOLTEDGE Toasted Vanilla can with a tan label.', 'Toasted Vanilla', 'vanilla'],
  'can-mocha.png': ['Deep brown VOLTEDGE Smooth Mocha can with copper lettering.', 'Smooth Mocha', 'mocha'],
  'can-trio-hero.png': ['VOLTEDGE Original Black, Toasted Vanilla and Smooth Mocha cans together.', 'Three-can lineup', 'trio'],
  'glass-pour.png': ['Cold brew poured over ice in a clear glass.', 'Iced pour', 'glass'],
  'beans-pile.png': ['A small pile of roasted coffee beans.', 'Roasted beans', 'beans'],
  'bean-macro.png': ['Close-up of a roasted coffee bean and its centre groove.', 'Bean detail', 'bean'],
  'bag-250g.png': ['Upright 250 g VOLTEDGE whole-bean coffee bag.', 'Whole-bean bag', 'bag'],
  'pack-12.png': ['VOLTEDGE cardboard carton for twelve cold brew cans.', '12-pack carton', 'carton'],
} as const satisfies Record<RenderKey, readonly [string, string, Motif]>;

export function getRender(key: RenderKey): RenderEntry {
  const [alt, suffix, motif] = definitions[key];
  return { alt, suffix, motif, ratio: key === 'can-trio-hero.png' ? 4 / 3 : 1, available: availability[key] };
}
