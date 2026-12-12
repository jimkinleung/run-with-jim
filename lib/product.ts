export const product = {
  name: 'Ridgeline One',
  tagline: 'Satellite trail navigator',
  price: 349,
  image: '/images/device.png',
  finishes: ['Graphite', 'Lichen', 'Granite'] as const,
  specs: [
    { label: 'Battery', value: '21 days' },
    { label: 'Weight', value: '118 g' },
    { label: 'Maps', value: 'Offline topo' },
    { label: 'Rating', value: 'IP68' },
  ],
  features: [
    'Two-way satellite messaging with no cell signal',
    'Preloaded 1:24k topo maps for 40,000+ trails',
    'One-press SOS with live location sharing',
  ],
}

export type Finish = (typeof product.finishes)[number]

export const SHIPPING = 0
export const TAX_RATE = 0.0825

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}
