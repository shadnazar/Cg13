// Mock data for Celesta Glow E-Commerce App

export const products = [
  {
    id: '1',
    name: '4-in-1 Anti-Aging Face Serum',
    shortName: 'Anti-Aging Serum',
    price: 399,
    codPrice: 450,
    originalPrice: 699,
    rating: 4.8,
    reviews: 2847,
    images: [
      'https://images.pexels.com/photos/7477814/pexels-photo-7477814.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7477815/pexels-photo-7477815.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7477816/pexels-photo-7477816.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    ingredients: ['Retinol', 'Niacinamide', 'Vitamin E', 'Hyaluronic Acid'],
    benefits: ['Anti-Aging', 'Hydration', 'Brightening', 'Skin Repair'],
    description: 'Clinically proven to reduce fine lines in 4 weeks. Our advanced formula combines powerful active ingredients to deliver visible results.',
    howToUse: 'Apply 2-3 drops to clean, dry skin. Gently massage in upward circular motions. Use morning and evening for best results.',
    clinicalResults: '94% of users reported reduced fine lines. 89% noticed improved skin firmness. 96% experienced enhanced hydration.'
  },
  {
    id: '2',
    name: 'Vitamin C Brightening Serum',
    shortName: 'Vitamin C Serum',
    price: 349,
    codPrice: 400,
    originalPrice: 599,
    rating: 4.7,
    reviews: 1923,
    images: [
      'https://images.pexels.com/photos/7477813/pexels-photo-7477813.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    ingredients: ['Vitamin C', 'Ferulic Acid', 'Vitamin E', 'Aloe Vera'],
    benefits: ['Brightening', 'Dark Spot Reduction', 'Antioxidant', 'Even Tone'],
    description: 'Pure Vitamin C formula for radiant, even-toned skin. Reduces dark spots and protects against environmental damage.',
    howToUse: 'Apply 3-4 drops to face and neck after cleansing. Follow with moisturizer. Use in morning routine with SPF.',
    clinicalResults: '91% saw brighter complexion. 87% noticed reduced dark spots. 93% reported more even skin tone.'
  },
  {
    id: '3',
    name: 'Hyaluronic Acid Hydrating Serum',
    shortName: 'Hydration Serum',
    price: 299,
    codPrice: 350,
    originalPrice: 499,
    rating: 4.9,
    reviews: 3156,
    images: [
      'https://images.pexels.com/photos/7477812/pexels-photo-7477812.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    ingredients: ['Hyaluronic Acid', 'Glycerin', 'Panthenol', 'Ceramides'],
    benefits: ['Deep Hydration', 'Plumping', 'Moisture Lock', 'Barrier Repair'],
    description: 'Multi-molecular weight hyaluronic acid for deep, lasting hydration. Plumps and smooths skin texture.',
    howToUse: 'Apply to damp skin after cleansing. Pat gently until absorbed. Layer under moisturizer.',
    clinicalResults: '98% experienced improved hydration. 92% noticed plumper skin. 95% felt smoother texture.'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    age: 42,
    location: 'Mumbai',
    rating: 5,
    text: 'After 4 weeks, my fine lines are noticeably reduced. My skin feels firmer and looks more radiant!',
    verified: true,
    product: 'Anti-Aging Serum'
  },
  {
    id: '2',
    name: 'Anjali Reddy',
    age: 38,
    location: 'Bangalore',
    rating: 5,
    text: 'The clinical results are real! My dermatologist even noticed the improvement. Highly recommend.',
    verified: true,
    product: 'Anti-Aging Serum'
  },
  {
    id: '3',
    name: 'Meera Patel',
    age: 45,
    location: 'Delhi',
    rating: 5,
    text: 'Best investment in my skincare routine. The hydration is amazing and the texture is so lightweight.',
    verified: true,
    product: 'Hydration Serum'
  }
];

export const trustBadges = [
  { label: 'Dermatologist Tested', icon: 'shield-check' },
  { label: 'Cruelty Free', icon: 'heart' },
  { label: 'Paraben Free', icon: 'leaf' },
  { label: 'Clinically Proven', icon: 'award' },
  { label: 'Made in India', icon: 'map-pin' }
];

export const benefits = [
  {
    id: '1',
    title: 'Deep Hydration',
    description: 'Multi-molecular hyaluronic acid penetrates deep for lasting moisture',
    image: 'https://images.pexels.com/photos/247759/pexels-photo-247759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
  },
  {
    id: '2',
    title: 'Enhanced Firmness',
    description: 'Active peptides and retinol boost collagen for firmer, lifted skin',
    image: 'https://images.pexels.com/photos/6496467/pexels-photo-6496467.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
  },
  {
    id: '3',
    title: 'Radiant Glow',
    description: 'Vitamin C and niacinamide brighten for luminous, even-toned skin',
    image: 'https://images.pexels.com/photos/6724484/pexels-photo-6724484.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
  }
];

export const blogPosts = [
  {
    id: '1',
    title: 'The Science Behind Retinol: Why It Works',
    excerpt: 'Discover the clinical evidence behind retinol and how it transforms aging skin at the cellular level.',
    image: 'https://images.pexels.com/photos/6724461/pexels-photo-6724461.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    readTime: '5 min',
    category: 'Science',
    date: '2026-04-15'
  },
  {
    id: '2',
    title: 'Complete Guide to Layering Serums',
    excerpt: 'Learn the correct order to apply your serums for maximum effectiveness and results.',
    image: 'https://images.pexels.com/photos/6724484/pexels-photo-6724484.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    readTime: '7 min',
    category: 'How To',
    date: '2026-04-10'
  },
  {
    id: '3',
    title: 'Understanding Hyaluronic Acid Molecular Weights',
    excerpt: 'Why molecular weight matters and how different sizes penetrate skin layers differently.',
    image: 'https://images.pexels.com/photos/6496467/pexels-photo-6496467.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    readTime: '6 min',
    category: 'Science',
    date: '2026-04-05'
  }
];

export const cart = {
  items: [],
  total: 0
};