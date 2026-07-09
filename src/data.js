// Central product & content data.
// Images use Unsplash source URLs (dark-background electronics) with tuned params.

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

// Hero storytelling products — each becomes one scroll "chapter".
export const heroProducts = [
  {
    id: 'phone',
    index: '01',
    name: 'Galaxy Vision Pro',
    category: 'Smartphone',
    title: ['POWERING YOUR', 'DIGITAL LIFE.'],
    description:
      'Flagship performance in your palm. A cinema-grade display and all-day battery, engineered for the way you live.',
    price: 'Rs. 1,49,999',
    accent: '#38e1ff',
    image: img('1511707171634-5f897ff02aa9'), // smartphone
  },
  {
    id: 'laptop',
    index: '02',
    name: 'ProBook Ultra 16',
    category: 'Laptop',
    title: ['BUILT FOR', 'CREATORS.'],
    description:
      'A featherweight chassis wrapped around desktop-class power. Render, code and create without limits.',
    price: 'Rs. 2,89,999',
    accent: '#4da3ff',
    image: img('1496181133206-80ce9b88a853'), // laptop
  },
  {
    id: 'headphones',
    index: '03',
    name: 'Aura Silence 900',
    category: 'Headphones',
    title: ['SOUND', 'REIMAGINED.'],
    description:
      'Adaptive noise cancellation and studio-tuned drivers. Every note, exactly as the artist intended.',
    price: 'Rs. 42,999',
    accent: '#8b5cff',
    image: img('1505740420928-5e560c06d30e'), // headphones
  },
  {
    id: 'watch',
    index: '04',
    name: 'Pulse Watch X',
    category: 'Wearable',
    title: ['STAY IN', 'THE FLOW.'],
    description:
      'Health, focus and connection on your wrist. A titanium companion that keeps pace with your day.',
    price: 'Rs. 58,999',
    accent: '#38e1ff',
    image: img('1523275335684-37898b6baf30'), // watch
  },
]

export const featuredProducts = [
  {
    id: 1,
    name: 'Galaxy Vision Pro',
    tag: 'New',
    category: 'Smartphone',
    price: 'Rs. 1,49,999',
    image: img('1511707171634-5f897ff02aa9', 800),
  },
  {
    id: 2,
    name: 'ProBook Ultra 16',
    tag: 'Bestseller',
    category: 'Laptop',
    price: 'Rs. 2,89,999',
    image: img('1496181133206-80ce9b88a853', 800),
  },
  {
    id: 3,
    name: 'Aura Silence 900',
    tag: 'Hot',
    category: 'Headphones',
    price: 'Rs. 42,999',
    image: img('1505740420928-5e560c06d30e', 800),
  },
  {
    id: 4,
    name: 'Pulse Watch X',
    tag: 'New',
    category: 'Wearable',
    price: 'Rs. 58,999',
    image: img('1523275335684-37898b6baf30', 800),
  },
  {
    id: 5,
    name: 'SonicPods Air',
    tag: 'Deal',
    category: 'Earbuds',
    price: 'Rs. 24,999',
    image: img('1572569511254-d8f925fe2cbb', 800),
  },
  {
    id: 6,
    name: 'FrameView 4K Monitor',
    tag: 'New',
    category: 'Display',
    price: 'Rs. 89,999',
    image: img('1527443224154-c4a3942d3acf', 800),
  },
]

export const categories = [
  {
    name: 'Phones',
    count: '120+ models',
    image: img('1592286927505-1def25115558', 900),
    span: 'lg:col-span-2',
  },
  {
    name: 'Laptops',
    count: '80+ models',
    image: img('1496181133206-80ce9b88a853', 900),
    span: '',
  },
  {
    name: 'Accessories',
    count: '300+ items',
    image: img('1600080972464-8e5f35f63d08', 900),
    span: '',
  },
  {
    name: 'Gadgets',
    count: '150+ items',
    image: img('1518770660439-4636190af475', 900),
    span: 'lg:col-span-2',
  },
]

export const reasons = [
  {
    title: 'Fast Delivery',
    text: 'Same-day dispatch across Kathmandu Valley and 2–3 day delivery nationwide, tracked end to end.',
    icon: 'truck',
  },
  {
    title: 'Genuine Products',
    text: '100% authentic, brand-sealed electronics sourced through authorised distributors — never grey market.',
    icon: 'shield',
  },
  {
    title: 'Warranty Support',
    text: 'Official manufacturer warranty plus our in-house service desk for repairs, replacements and setup.',
    icon: 'wrench',
  },
]

export const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '1,200+', label: 'Products' },
  { value: '15', label: 'Years in Kathmandu' },
  { value: '4.9★', label: 'Average Rating' },
]
