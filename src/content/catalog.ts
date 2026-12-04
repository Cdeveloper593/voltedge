import type { FlavourId, Product, ProductId } from '../lib/types';

export const pack = { canCount: 12, volumeMl: 335, imprint: '12 × 335 ml' } as const;
export const perCan = {
  caffeineMg: 200, citicolineMg: 250, dairyFree: true, coffee: 'Single-origin Colombian coffee',
  adaptogens: ['ashwagandha', 'rhodiola'],
} as const;

const single = { ...pack, kind: 'single', listCents: 4599 } as const;
export const flavourIds = ['original-black', 'toasted-vanilla', 'smooth-mocha'] as const satisfies readonly FlavourId[];
export const productIds = [...flavourIds, 'variety-pack'] as const;

export const catalog = {
  'original-black': {
    ...single, id: 'original-black', name: 'Original Black', render: 'can-black.png', accent: 'signal-red',
    tastingNote: 'Dark roast up front, a clean finish over ice. For the fridge that never has milk in it.',
    mix: { 'original-black': 12, 'toasted-vanilla': 0, 'smooth-mocha': 0 },
  },
  'toasted-vanilla': {
    ...single, id: 'toasted-vanilla', name: 'Toasted Vanilla', render: 'can-vanilla.png', accent: 'vanilla-tan',
    tastingNote: 'Toasty at the first sniff. Give it a sip and the coffee comes through the vanilla.',
    mix: { 'original-black': 0, 'toasted-vanilla': 12, 'smooth-mocha': 0 },
  },
  'smooth-mocha': {
    ...single, id: 'smooth-mocha', name: 'Smooth Mocha', render: 'can-mocha.png', accent: 'mocha',
    tastingNote: 'Coffee first, then a soft cocoa note that hangs around after the ice shifts.',
    mix: { 'original-black': 0, 'toasted-vanilla': 0, 'smooth-mocha': 12 },
  },
  'variety-pack': {
    ...pack, id: 'variety-pack', name: 'Variety Pack', kind: 'mixed', render: 'pack-12.png', accent: 'ink', listCents: 4799,
    tastingNote: 'Four of each flavour. One shelf decision.',
    mix: { 'original-black': 4, 'toasted-vanilla': 4, 'smooth-mocha': 4 },
  },
} as const satisfies Record<ProductId, Product>;

export function isProductId(value: unknown): value is ProductId {
  return typeof value === 'string' && Object.hasOwn(catalog, value);
}
