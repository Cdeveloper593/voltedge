import type { CartLine, CartSnapshotV1, LineKey } from './types';

export const maxQuantity = 99;
export const emptyCart: CartSnapshotV1 = { version: 1, lines: [], offerClaimed: false };

export type CartAction =
  | { type: 'hydrate'; snapshot: CartSnapshotV1 }
  | { type: 'add'; productId: CartLine['productId']; plan: CartLine['plan'] }
  | { type: 'increment' | 'decrement' | 'remove'; key: LineKey }
  | { type: 'claim-offer' };

export function lineKey({ productId, plan }: Pick<CartLine, 'productId' | 'plan'>): LineKey {
  return plan.kind === 'once' ? `${productId}:once` : `${productId}:sub:${plan.cadence}`;
}

export function cartReducer(state: CartSnapshotV1, action: CartAction): CartSnapshotV1 {
  switch (action.type) {
    case 'hydrate': return action.snapshot;
    case 'claim-offer': return state.offerClaimed ? state : { ...state, offerClaimed: true };
    case 'add': {
      const key = lineKey(action);
      if (state.lines.some(line => lineKey(line) === key)) return cartReducer(state, { type: 'increment', key });
      return { ...state, lines: [...state.lines, { productId: action.productId, plan: { ...action.plan }, quantity: 1 }] };
    }
    case 'increment':
    case 'decrement':
    case 'remove': {
      const index = state.lines.findIndex(line => lineKey(line) === action.key);
      if (index < 0) return state;
      if (action.type === 'remove') return { ...state, lines: state.lines.filter((_, position) => position !== index) };
      const line = state.lines[index];
      const quantity = Math.min(maxQuantity, Math.max(1, line.quantity + (action.type === 'increment' ? 1 : -1)));
      if (quantity === line.quantity) return state;
      const lines = [...state.lines];
      lines[index] = { ...line, quantity };
      return { ...state, lines };
    }
  }
}
