export const CATEGORIES = [
  { id: '1', name: 'Mobile', icon: 'smartphone' },
  { id: '2', name: 'Laptop', icon: 'laptop' },
  { id: '3', name: 'Watch', icon: 'watch' },
  { id: '4', name: 'Shoes', icon: 'shoelace' },
  { id: '5', name: 'Beauty', icon: 'sparkles' },
  { id: '6', name: 'Ring', icon: 'gem' },
  { id: '7', name: 'Gaming', icon: 'gamepad-2' },
  { id: '8', name: 'Home', icon: 'home' },
];

export const PRODUCTS = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 159000,
    rating: 4.8,
    reviews: 124,
    image: require('../assets/images/resources/img102.jpg'),
    category: 'Mobile',
    description: 'The iPhone 15 Pro Max has a strong and light aerospace-grade titanium design with a textured matte-glass back.',
    variations: [
      { id: 'v1', color: 'Natural Titanium', hex: '#BEBBB4' },
      { id: 'v2', color: 'Blue Titanium', hex: '#444850' },
      { id: 'v3', color: 'White Titanium', hex: '#F2F3EE' },
      { id: 'v4', color: 'Black Titanium', hex: '#444445' },
    ]
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    price: 4500,
    rating: 4.9,
    reviews: 890,
    image: require('../assets/images/resources/img20.jpg'),
    category: 'Laptop',
    description: 'Ergonomic wireless mouse with high precision sensor.',
  },
  {
    id: '3',
    name: 'Wall Clock Antique',
    price: 3500,
    rating: 4.7,
    reviews: 210,
    image: require('../assets/images/resources/img8.jpg'),
    category: 'Home',
    description: 'Elegant antique wall clock with anchor design.',
  },
  {
    id: '4',
    name: 'Beauty Serum',
    price: 2800,
    rating: 4.8,
    reviews: 450,
    image: require('../assets/images/resources/img444.jpg'),
    category: 'Beauty',
    description: 'Nourish your skin with natural extracts.',
  },
  {
    id: '5',
    name: 'Designer Shoes',
    price: 15000,
    rating: 4.9,
    reviews: 56,
    image: require('../assets/images/resources/img354.jpg'),
    category: 'Shoes',
    description: 'Exquisite designer shoes for a perfect stride.',
  },
  {
    id: '6',
    name: 'Leather Boots',
    price: 12500,
    rating: 4.6,
    reviews: 320,
    image: require('../assets/images/resources/img24.jpg'),
    category: 'Shoes',
    description: 'Durable and stylish leather boots for all terrains.',
  },
];

export const FLASH_SALE = [
  { id: 'fs1', discount: '20% OFF', name: 'Digital Watch', image: require('../assets/images/resources/img334.jpg'), price: 15000 },
  { id: 'fs2', discount: '15% OFF', name: 'Smart Watch', image: require('../assets/images/resources/img16.jpg'), price: 9500 },
];
