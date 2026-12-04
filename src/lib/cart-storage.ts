import { isProductId } from '../content/catalog';
import { emptyCart, lineKey, maxQuantity } from './cart';
import type { CartLine, CartSnapshotV1, LineKey, PurchasePlan } from './types';

export const cartStorageKey = 'voltedge.cart.v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parsePlan(value: unknown): PurchasePlan | undefined {
  if (!isRecord(value)) return;
  if (value.kind === 'once' && !Object.hasOwn(value, 'cadence')) return { kind: 'once' };
  const { cadence } = value;
  if (value.kind === 'sub' && (cadence === 30 || cadence === 60 || cadence === 90)) return { kind: 'sub', cadence };
}

export function parseCart(value: unknown): CartSnapshotV1 | undefined {
  if (!isRecord(value) || value.version !== 1 || typeof value.offerClaimed !== 'boolean' || !Array.isArray(value.lines)) return;
  const lines = new Map<LineKey, CartLine>();
  for (const candidate of value.lines as unknown[]) {
    if (!isRecord(candidate)) continue;
    const { productId, quantity } = candidate;
    const plan = parsePlan(candidate.plan);
    if (!isProductId(productId) || !plan || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) continue;
    const key = lineKey({ productId, plan });
    lines.set(key, { productId, plan, quantity: Math.min(maxQuantity, (lines.get(key)?.quantity ?? 0) + quantity) });
  }
  return { version: 1, lines: [...lines.values()], offerClaimed: value.offerClaimed };
}

export function loadCart(getStorage = () => window.localStorage): CartSnapshotV1 {
  try {
    const saved = getStorage().getItem(cartStorageKey);
    return saved === null ? emptyCart : parseCart(JSON.parse(saved)) ?? emptyCart;
  } catch {
    return emptyCart;
  }
}

export function saveCart(snapshot: CartSnapshotV1, getStorage = () => window.localStorage): void {
  try {
    getStorage().setItem(cartStorageKey, JSON.stringify(parseCart(snapshot)));
  } catch {
    return;
  }
}
