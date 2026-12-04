'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode, type RefObject } from 'react';
import { cartReducer, emptyCart, type CartAction } from '../../lib/cart';
import { loadCart, saveCart } from '../../lib/cart-storage';
import { cartTotals } from '../../lib/pricing';
import type { CartSnapshotV1, CartTotals } from '../../lib/types';

type PurchaseAction = Exclude<CartAction, { type: 'hydrate' }>;
interface CartContextValue {
  hydrated: boolean;
  snapshot: CartSnapshotV1;
  totals: CartTotals;
  dispatch: (action: PurchaseAction) => void;
  isOpen: boolean;
  openCart: (element: HTMLElement) => void;
  closeCart: () => void;
  opener: RefObject<HTMLElement | null>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [snapshot, dispatch] = useReducer(cartReducer, emptyCart);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const opener = useRef<HTMLElement>(null);
  const openCart = useCallback((element: HTMLElement) => {
    opener.current = element;
    setOpen(true);
  }, []);
  const closeCart = useCallback(() => setOpen(false), []);

  useEffect(() => {
    dispatch({ type: 'hydrate', snapshot: loadCart() });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveCart(snapshot);
  }, [hydrated, snapshot]);

  const dispatchWhenReady = useCallback((action: PurchaseAction) => {
    if (hydrated) dispatch(action);
  }, [hydrated]);
  const value = useMemo(() => ({ hydrated, snapshot, totals: cartTotals(snapshot), dispatch: dispatchWhenReady, isOpen, openCart, closeCart, opener }), [hydrated, snapshot, dispatchWhenReady, isOpen, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
