import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CartProvider } from '../components/shop/CartProvider';
import { CartDrawer } from '../components/shop/CartDrawer';
import { brand } from '../content/storefront';
import './globals.css';

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><CartProvider>{children}<CartDrawer /></CartProvider></body></html>;
}
