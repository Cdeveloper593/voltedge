export const navLinks = [
  ['Shop', '#shop'], ['Why Voltedge', '#why-voltedge'], ['Reviews', '#reviews'], ['FAQ', '#faq'],
] as const;
export const footerLinks = [...navLinks, ['Subscriptions', '#subscribe'], ['Contact', '#faq-contact'], ['Back to top', '#top']] as const;

export const brand = {
  name: 'VOLTEDGE',
  title: 'VOLTEDGE — Performance Cold Brew',
  description: 'Shop dairy-free Colombian cold brew in 335 ml cans. Choose a flavour, try the mixed 12-pack or save 15% on repeat deliveries.',
};

export const hero = {
  eyebrow: 'PERFORMANCE COLD BREW', headline: ['GET VOLTED.', 'STAY VOLTED.'],
  deck: 'Single-origin Colombian coffee, brewed cold and packed twelve at a time.',
  cta: 'Shop the 12-packs', marquee: 'REAL COFFEE • PERFORMANCE • COLD BREW •', pause: 'Pause marquee', play: 'Play marquee',
};

export const navigation = { skip: 'Skip to content', menu: 'Menu', close: 'Close menu', cart: (count: number) => `Cart (${count})` };
export const shop = { heading: 'Pick your 12-pack.', flavour: 'Flavour', dairyFree: 'Dairy-free', add: 'Add to cart', addVariety: 'Add Variety Pack' };
export const editorial = {
  benefits: 'Read the side of the can.', breakHeading: 'DAMN GOOD COFFEE',
  breakLine: 'Pour it over ice and listen for the cubes to shift.',
  reviews: 'They can confirm.', reviewDisclosure: 'Fictional tasting notes for this demo.',
  faq: 'Before you crack a can.',
};
export const subscription = {
  heading: 'Subscribe & save 15%', deck: 'Put a case on your calendar. Subscription packs ship free, and you can skip or cancel anytime.',
  pack: 'Choose a pack', cadence: 'Delivery every', days: (days: number) => `${days} days`,
  interval: (days: number) => `Every ${days} days`, once: (price: string) => `One-time: ${price}`,
  price: (price: string) => `${price} per 12-pack`, add: 'Add subscription', footnote: 'Demo only. No recurring payment is created.',
};
export const newsletter = {
  heading: 'Notes from the cold shelf.', lead: 'Roast notes, serving ideas and 10% off your first one-time order.',
  explore: 'Explore', copyright: '© 2026 VOLTEDGE. Demo storefront.',
};

export const drawer = {
  heading: 'Your cart', close: 'Close cart', empty: 'Your cart is empty.', prompt: 'Pick a 12-pack to get started.', shop: hero.cta,
  once: 'One-time', interval: subscription.interval, price: (price: string) => `${price} per pack`,
  decrease: 'Decrease quantity', increase: 'Increase quantity', remove: 'Remove', limit: 'Limit: 99 packs per line.',
  list: 'Packs at list price', subscriptionSavings: 'Subscription savings', welcomeSavings: 'First-order savings', subtotal: 'Subtotal',
  shipping: 'Shipping and tax aren’t calculated in this demo.', subscriptionShipping: 'Subscription packs ship free.',
  continue: 'Continue shopping', preview: 'Preview checkout', confirmation: 'Demo checkout. No order was placed and no payment was taken.',
};

export const signup = {
  offer: 'Join Voltedge — 10% off your first order', open: 'Get 10% off', close: 'Close signup',
  field: 'Email address', claim: 'Claim 10%', join: 'Join the list',
  helper: 'One-time packs only. Demo signup; no email is sent.', blank: 'Enter an email address.',
  invalid: 'Use an address like name@example.com.', success: "You're in.",
  ready: 'Your 10% is ready on one-time packs in the cart.',
};

export const benefits = [
  ['Cold Brew', 'Single-origin Colombian coffee, brewed cold. The roast is the first thing you taste.'],
  ['Natural Caffeine', '200 mg per can, all from coffee. Made for the long stretch, not the spike-and-slump chase.'],
  ['Citicoline', '250 mg in every 335 ml can. One can is one serving, so there’s no serving-size math.'],
  ['Adaptogens', 'Ashwagandha and rhodiola round out the recipe. All three flavours are dairy-free.'],
] as const;

export const reviews = [
  ['01', 'I pour the black one into a jam jar before I ink the press. By the last proof the ice is half gone, but I can still taste the roast.', 'Nell Arlen · Letterpress printer · Tacoma'],
  ['02', 'I brought the vanilla to a six o’clock soundcheck and forgot my usual splash of milk. Turns out that’s how I like it.', 'Ivo Penn · Sound technician · Providence'],
  ['03', 'I split the mocha over two glasses when the shop closes. My brother always takes the one with less ice.', 'Mara Solis · Bike mechanic · Tucson'],
] as const;

export const faq = [
  ['faq-contact', 'Where can I send a question about a case?', 'Our demo desk is crew@voltedge.example. It’s a sample address, not a monitored inbox.'],
  ['faq-bulk', 'Can I stock a green room or a whole office?', 'For a bulk request, the useful details are the date, city and rough number of 12-packs. We don’t take event orders in this demo.'],
  ['faq-repeat', 'How often can a repeat case turn up?', 'Choose a delivery every 30, 60 or 90 days. Each case costs 15% less and ships free. Skip a delivery or cancel anytime. The demo won’t bill you.'],
  ['faq-plants', 'Which plants are in the adaptogen blend?', 'We use two botanicals: ashwagandha and rhodiola. Both go into all three flavours.'],
  ['faq-citicoline', 'What does the citicoline number on the can mean?', 'It’s the amount in one serving: 250 mg of citicoline in a 335 ml can.'],
  ['faq-caffeine', 'Is the caffeine figure for a can or a case?', 'One 335 ml can contains 200 mg of natural caffeine from the Colombian cold brew. That figure is for one can, not all twelve.'],
] as const;
