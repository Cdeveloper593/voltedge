import { catalog } from '../content/catalog';
import type { CartSnapshotV1, CartTotals, ProductId, PurchasePlan } from './types';

export function unitPrice(productId: ProductId, plan: PurchasePlan, offerClaimed = false): number {
  const percent = plan.kind === 'sub' ? 85 : offerClaimed ? 90 : 100;
  return Math.floor((catalog[productId].listCents * percent + 50) / 100);
}

export function cartTotals({ lines, offerClaimed }: CartSnapshotV1): CartTotals {
  const totals = { count: 0, listSubtotal: 0, subscriptionSavings: 0, firstOrderSavings: 0, subtotal: 0 };
  for (const { productId, plan, quantity } of lines) {
    const list = catalog[productId].listCents * quantity;
    const payable = unitPrice(productId, plan, offerClaimed) * quantity;
    totals.count += quantity;
    totals.listSubtotal += list;
    totals.subtotal += payable;
    if (plan.kind === 'sub') totals.subscriptionSavings += list - payable;
    else totals.firstOrderSavings += list - payable;
  }
  return totals;
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatUsd = (cents: number) => usd.format(cents / 100);
