import { navigation } from '../content/storefront';
import { OfferBar } from '../components/chrome/OfferBar';
import { StickyNav } from '../components/chrome/StickyNav';
import { Footer } from '../components/chrome/Footer';
import { HeroPoster } from '../components/sections/HeroPoster';
import { ShopPanel } from '../components/sections/ShopPanel';
import { BenefitsGrid } from '../components/sections/BenefitsGrid';
import { CoffeeBreak } from '../components/sections/CoffeeBreak';
import { Reviews } from '../components/sections/Reviews';
import { SubscriptionStrip } from '../components/sections/SubscriptionStrip';
import { FaqAccordion } from '../components/sections/FaqAccordion';

export default function Home() {
  return <>
    <a className="sr-only focus:not-sr-only skip-link" href="#main">{navigation.skip}</a>
    <OfferBar />
    <StickyNav />
    <main id="main" tabIndex={-1}>
      <HeroPoster />
      <ShopPanel />
      <BenefitsGrid />
      <CoffeeBreak />
      <Reviews />
      <SubscriptionStrip />
      <FaqAccordion />
    </main>
    <Footer />
  </>;
}
