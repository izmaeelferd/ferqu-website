const PRODUCTS_KEY = 'ferqu_products';

const initialProducts = [
  {
    id: 'product_1',
    name: 'FER_QU Vert Royal',
    type: 'Eau de Parfum',
    size: '100ml',
    price: 149.00,
    rating: 4.9,
    reviews: 320,
    category: 'Fresh',
    image: 'https://images.unsplash.com/photo-1654624752598-0484c92e9ace?w=800&q=80',
    description: 'A refreshing blend of citrus, green tea, and soft woods. Elegant, calm and unforgettable.',
    notes: {
      top: ['Bergamot', 'Lemon', 'Green Tea'],
      heart: ['Jasmine', 'Violet', 'Lily of the Valley'],
      base: ['Musk', 'Cedarwood', 'Amber']
    },
    variants: [{
      id: 'variant_1',
      title: '100ml',
      price_in_cents: 14900,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$149.00',
      manage_inventory: false
    }]
  },
  {
    id: 'product_2',
    name: 'FER_QU Oud Supreme',
    type: 'Eau de Parfum',
    size: '50ml',
    price: 159.00,
    rating: 4.9,
    reviews: 287,
    category: 'Woody',
    image: 'https://images.unsplash.com/photo-1672140940042-1f2e27cf64df?w=800&q=80',
    description: 'Rich and mysterious with precious oud and rose. A timeless classic.',
    notes: {
      top: ['Saffron', 'Cardamom', 'Bergamot'],
      heart: ['Oud', 'Rose', 'Jasmine'],
      base: ['Sandalwood', 'Amber', 'Musk']
    },
    variants: [{
      id: 'variant_2',
      title: '50ml',
      price_in_cents: 15900,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$159.00',
      manage_inventory: false
    }]
  },
  {
    id: 'product_3',
    name: 'FER_QU Amber Elixir',
    type: 'Eau de Parfum',
    size: '100ml',
    price: 129.00,
    rating: 4.5,
    reviews: 412,
    category: 'Night',
    image: 'https://images.unsplash.com/photo-1617906959383-97df5c959dcb?w=800&q=80',
    description: 'Warm and sensual with amber and vanilla notes. Perfect for evening wear.',
    notes: {
      top: ['Ginger', 'Cinnamon', 'Bergamot'],
      heart: ['Amber', 'Vanilla', 'Tonka Bean'],
      base: ['Sandalwood', 'Cedarwood', 'Musk']
    },
    variants: [{
      id: 'variant_3',
      title: '100ml',
      price_in_cents: 12900,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$129.00',
      manage_inventory: false
    }]
  },
  {
    id: 'product_4',
    name: 'FER_QU Emerald Luxe',
    type: 'Eau de Parfum',
    size: '100ml',
    price: 139.00,
    rating: 4.9,
    reviews: 356,
    category: 'Floral',
    image: 'https://images.unsplash.com/photo-1618475328378-661c26161e0d?w=800&q=80',
    description: 'Fresh and elegant with floral heart. A signature scent for the modern woman.',
    notes: {
      top: ['Lemon', 'Grapefruit', 'Green Tea'],
      heart: ['Lily of the Valley', 'Peony', 'Iris'],
      base: ['Cedarwood', 'Vetiver', 'Musk']
    },
    variants: [{
      id: 'variant_4',
      title: '100ml',
      price_in_cents: 13900,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$139.00',
      manage_inventory: false
    }]
  },
  {
    id: 'product_5',
    name: 'FER_QU Noir Intense',
    type: 'Eau de Parfum',
    size: '100ml',
    price: 119.00,
    rating: 4.6,
    reviews: 298,
    category: 'Woody',
    image: 'https://images.unsplash.com/photo-1638983352834-36c3a50a8aac?w=800&q=80',
    description: 'Dark and sophisticated with leather and tobacco. For the bold and daring.',
    notes: {
      top: ['Black Pepper', 'Cardamom', 'Bergamot'],
      heart: ['Leather', 'Tobacco', 'Iris'],
      base: ['Vetiver', 'Sandalwood', 'Musk']
    },
    variants: [{
      id: 'variant_5',
      title: '100ml',
      price_in_cents: 11900,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$119.00',
      manage_inventory: false
    }]
  },
  {
    id: 'product_6',
    name: 'FER_QU Rose Royale',
    type: 'Eau de Parfum',
    size: '100ml',
    price: 144.00,
    rating: 4.8,
    reviews: 389,
    category: 'Floral',
    image: 'https://images.unsplash.com/photo-1676124663538-eb95214e3984?w=800&q=80',
    description: 'Romantic and timeless with Bulgarian rose. A classic beauty.',
    notes: {
      top: ['Raspberry', 'Bergamot', 'Pink Pepper'],
      heart: ['Rose', 'Peony', 'Geranium'],
      base: ['Sandalwood', 'Musk', 'Amber']
    },
    variants: [{
      id: 'variant_6',
      title: '100ml',
      price_in_cents: 14400,
      currency: 'USD',
      currency_info: { code: 'USD', symbol: '$', template: '$1' },
      price_formatted: '$144.00',
      manage_inventory: false
    }]
  }
];

export const initializeProducts = () => {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initialProducts));
  }
};

export const getProducts = (category = null) => {
  initializeProducts();
  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
  
  if (category && category !== 'All') {
    return products.filter(p => p.category === category);
  }
  
  return products;
};

export const getProduct = (id) => {
  initializeProducts();
  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
  return products.find(p => p.id === id);
};

export const searchProducts = (query) => {
  initializeProducts();
  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
  const lowerQuery = query.toLowerCase();
  
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.notes.top.some(note => note.toLowerCase().includes(lowerQuery)) ||
    p.notes.heart.some(note => note.toLowerCase().includes(lowerQuery)) ||
    p.notes.base.some(note => note.toLowerCase().includes(lowerQuery))
  );
};