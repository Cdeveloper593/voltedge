import type { RenderKey } from '../content/media';

export type FlavourId = 'original-black' | 'toasted-vanilla' | 'smooth-mocha';
export type ProductId = FlavourId | 'variety-pack';
export const cadences = [30, 60, 90] as const;
export type CadenceDays = typeof cadences[number];
export type PurchasePlan = { kind: 'once' } | { kind: 'sub'; cadence: CadenceDays };

export interface Product {
  id: ProductId;
  name: string;
  kind: 'single' | 'mixed';
  tastingNote: string;
  render: RenderKey;
  accent: 'signal-red' | 'vanilla-tan' | 'mocha' | 'ink';
  listCents: number;
  canCount: 12;
  volumeMl: 335;
  mix: Readonly<Record<FlavourId, number>>;
}

export type LineKey = `${ProductId}:once` | `${ProductId}:sub:${CadenceDays}`;
export interface CartLine {
  readonly productId: ProductId;
  readonly plan: Readonly<PurchasePlan>;
  readonly quantity: number;
}

export interface CartSnapshotV1 {
  readonly version: 1;
  readonly lines: readonly CartLine[];
  readonly offerClaimed: boolean;
}

export interface CartTotals {
  count: number;
  listSubtotal: number;
  subscriptionSavings: number;
  firstOrderSavings: number;
  subtotal: number;
}
