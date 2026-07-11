// Central product & content data.
// Images use Unsplash source URLs (dark-background electronics) with tuned params.

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

// 3:4 portrait crop for the orbiting hero cards.
const gimg = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=420&h=560&q=80`

// Shared placeholder copy for the project detail pages. Each of the 12 orbiting
// cards opens a project page; only the title varies for now — the two body
// paragraphs and the eyebrow are shared placeholders (swap per-project later).
const PROJECT_EYEBROW = 'The Concept'
const PROJECT_PARAGRAPHS = [
  'A quiet study in texture and light, captured across the rural estates of southern France. This series explores the interplay between architecture, nature, and the human form — finding beauty in the spaces where the cultivated meets the untamed.',
  'Shot over three weeks during late autumn, the warm natural palette and soft directional light give each frame a sense of stillness. The project is a meditation on place, presence, and the slow passage of time through forgotten landscapes.',
]

// 12 dark-background electronics photos for the orbiting sphere hero, chosen by
// measured mean luminance (darkest first) so the set stays moody and cohesive.
// Alternates portrait product shots with interior / spatial shots for rhythm.
// Each carries a short, evocative project name shown on its detail page.
export const heroGallery = [
  { id: 'g01', alt: 'Electronics detail', image: gimg('1517336714731-489689fd1ca8'), name: 'The Merge' },
  { id: 'g02', alt: 'Product still life', image: gimg('1546027658-7aa750153465'), name: 'Still Life' },
  { id: 'g03', alt: 'Device close-up', image: gimg('1595941069915-4ebc5197c14a'), name: 'Golden Hour' },
  { id: 'g04', alt: 'Gadget in low light', image: gimg('1610945265064-0e34e5519bbf'), name: 'Nightfall' },
  { id: 'g05', alt: 'Studio product shot', image: gimg('1526738549149-8e07eca6c147'), name: 'Maison' },
  { id: 'g06', alt: 'Circuit detail', image: gimg('1518770660439-4636190af475'), name: 'The Crossing' },
  { id: 'g07', alt: 'Portable speaker', image: gimg('1608043152269-423dbba4e7e1'), name: 'Reverie' },
  { id: 'g08', alt: 'Interior setup', image: gimg('1550009158-9ebf69173e03'), name: 'The Hollow' },
  { id: 'g09', alt: 'Living-room display', image: gimg('1527443224154-c4a3942d3acf'), name: 'Solitude' },
  { id: 'g10', alt: 'Over-ear headphones', image: gimg('1484704849700-f032a568e944'), name: 'Aftermath' },
  { id: 'g11', alt: 'Workspace scene', image: gimg('1618384887929-16ec33fab9ef'), name: 'The Ritual' },
  { id: 'g12', alt: 'Laptop on desk', image: gimg('1496181133206-80ce9b88a853'), name: 'Passage' },
].map((c) => ({ ...c, eyebrow: PROJECT_EYEBROW, paragraphs: PROJECT_PARAGRAPHS }))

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
