import { Product } from './types';

export const PRODUCTS: Product[] = [
  // BROWNIES
  {
    id: 'b1',
    name: 'Dark Chocolate Fudge Brownie',
    description: 'Our signature fudgy brownie, made with premium cocoa and loaded with dark chocolate chunks for an intense chocolate experience.',
    price: 275,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 42,
    features: ['Extra Fudgy', 'Premium Dark Chocolate', 'Baked Fresh Daily']
  },
  {
    id: 'b2',
    name: 'Dark Chocolate Oreos Brownie',
    description: 'Our signature fudgy chocolate brownie topped and loaded with crunchy crushed Oreos. The perfect blend of textures.',
    price: 300,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 29,
    features: ['Oreo Crunch', 'Fudgy Core', 'Kid Favorite']
  },
  {
    id: 'b3',
    name: 'Dark Chocolate Cheesecake Brownie',
    description: 'Fudgy dark chocolate brownie base with a rich, tangy cream cheese swirl baked right into the top.',
    price: 350,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1548907040-4d42b521251c?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 37,
    features: ['Cream Cheese Swirl', 'Rich & Tangy', 'Irresistible']
  },
  {
    id: 'b4',
    name: 'Red Velvet Oreos Brownie',
    description: 'Vibrant red velvet brownie with a subtle hint of cocoa, swirled with premium cream cheese and loaded with Oreo cookies.',
    price: 350,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1615830099777-1583c272a245?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 18,
    features: ['Stunning Red Velvet', 'Oreo Crumb', 'Tangy Sweet']
  },
  {
    id: 'b5',
    name: 'Dark Chocolate Pistachio Cream Brownie',
    description: 'Rich dark chocolate brownie topped with an artisan house-made pistachio cream drizzle and roasted crushed pistachios.',
    price: 400,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 23,
    features: ['Artisan Pistachio Cream', 'Roasted Nut Crunch', 'Gourmet Flavor']
  },
  {
    id: 'b6',
    name: 'Dark Chocolate Oreos Cheesecake Brownie',
    description: 'An ultimate combination: fudgy chocolate brownie layered with a cheesecake swirl and loaded with crushed Oreo pieces.',
    price: 400,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 15,
    features: ['Triple Layered', 'Cheesecake Swirl', 'Oreo Overload']
  },
  {
    id: 'b7',
    name: 'Brookie',
    description: 'Half rich chocolate chip cookie, half ultra-fudgy brownie. Why choose when you can have the absolute best of both worlds?',
    price: 400,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 31,
    features: ['Cookie & Brownie Hybrid', 'Golden Crust', 'Chewy Center']
  },
  {
    id: 'b8',
    name: 'Peanut Butter Swirl Brownie',
    description: 'Creamy peanut butter lightly salted and swirled into our signature dark chocolate brownie base. A salty-sweet masterpiece.',
    price: 400,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 22,
    features: ['Creamy Peanut Butter', 'Salty-Sweet Balance', 'Peanut Butter Lovers']
  },
  {
    id: 'b9',
    name: 'Customised Brownie Slab 8x8',
    description: 'Planning an event or want a special message? Get a whole 8x8 customized brownie slab. Perfect for birthdays, anniversaries, or sharing!',
    price: 2560,
    category: 'brownies',
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bdf7f1539?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 11,
    features: ['Feeds 8-12', 'Custom Toppings & Messages', 'Special Occasion Masterpiece']
  },

  // COOKIES
  {
    id: 'c1',
    name: 'Classic Chocolate Chip Cookie',
    description: 'Perfectly crisp edges, a soft chewy center, and loaded with premium milk and dark chocolate chips. A classic done right.',
    price: 300,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 56,
    features: ['Crisp Edges', 'Soft Chewy Center', 'Double Chocolate Chips']
  },
  {
    id: 'c2',
    name: 'NYC Chocolate Chunk Cookie',
    description: 'Thick, heavy, New York style cookie with a high-domed structure, packed with huge pools of melted dark chocolate chunks.',
    price: 320,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1624353322073-b7af3c52686e?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 47,
    features: ['Thick NYC Style', 'Melted Chocolate Pools', 'Warm & Gooey']
  },
  {
    id: 'c3',
    name: 'Double Chocolate Cookie',
    description: 'Rich Dutch cocoa cookie dough loaded with semi-sweet chocolate chips for a double dose of chocolate heaven.',
    price: 345,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 19,
    features: ['Rich Dutch Cocoa', 'Soft Baked', 'Chocolate Chunks']
  },
  {
    id: 'c4',
    name: 'Triple Chocolate Cookie',
    description: 'Dark chocolate cookie dough stuffed with white chocolate chips, milk chocolate chips, and dark chocolate chunks. Extreme chocolate indulgence.',
    price: 350,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1558961309-dbdf71799f14?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 34,
    features: ['White, Milk & Dark Chocolate', 'Ultra Chewy', 'Fudgy Center']
  },
  {
    id: 'c5',
    name: 'Red Velvet Cream Cheese Cookie',
    description: 'A beautiful red velvet cookie with a hint of cocoa, stuffed with a decadent, sweet cream cheese center.',
    price: 355,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 25,
    features: ['Cream Cheese Filled', 'Vibrant Red Velvet', 'Rich Decadence']
  },
  {
    id: 'c6',
    name: 'Red Velvet Cookies & Cream',
    description: 'Beautiful red velvet cookie loaded with white chocolate chips and crushed Oreo cookies, providing an incredible cookies & cream texture.',
    price: 375,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1548907040-4d42b521251c?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 14,
    features: ['Oreo Loaded', 'White Chocolate Chips', 'Chewy & Crisp']
  },
  {
    id: 'c7',
    name: 'Chocolatechip Nutella Cookie',
    description: 'Our premium chocolate chip cookie stuffed with a molten, creamy core of pure Nutella hazelnut spread.',
    price: 375,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1558961309-dbdf71799f14?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 39,
    features: ['Molten Nutella Center', 'Hazelnut Hints', 'Best Seller']
  },
  {
    id: 'c8',
    name: 'Double Chocolate Pistachio Cookie',
    description: 'A deep chocolate cookie dough packed with green pistachio crumbs and loaded with pools of dark chocolate.',
    price: 380,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 16,
    features: ['Roasted Pistachios', 'Dark Chocolate Pools', 'Salty-Sweet Harmony']
  },
  {
    id: 'c9',
    name: 'Matcha Strawberry Jam Cookie',
    description: 'Premium Japanese Uji Matcha cookie dough offering a sophisticated earthy note, paired beautifully with a sweet strawberry jam center.',
    price: 380,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1536680465769-2365207b035e?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 20,
    features: ['Uji Matcha Dough', 'House Strawberry Jam', 'Earthy & Sweet']
  },
  {
    id: 'c10',
    name: 'Brookie Cookie',
    description: 'The ultimate cookie mashup—crispy chocolate chip cookie dough swirled with fudgy brownie dough, baked into a single golden cookie.',
    price: 385,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 28,
    features: ['Swirled Dough', 'Chewy Core', 'Dual Flavor']
  },
  {
    id: 'c11',
    name: "S'more's Cookie",
    description: 'Graham cracker cookie dough loaded with chocolate chunks and topped with a toasted, gooey campfire marshmallow.',
    price: 385,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 33,
    features: ['Gooey Toasted Marshmallow', 'Graham Cracker Base', 'Campfire Vibes']
  },
  {
    id: 'c12',
    name: 'Lemon Cheesecake Cookie',
    description: 'A refreshingly bright lemon-infused cookie dough stuffed with a rich cream cheese filling and finished with lemon zest.',
    price: 390,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1558961309-dbdf71799f14?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 17,
    features: ['Bright Lemon Zest', 'Cheesecake Center', 'Refreshingly Sweet']
  },

  // SOURDOUGH & ARTISAN BREAD (Irha's specialty!)
  {
    id: 's1',
    name: 'Signature Classic Sourdough Loaf',
    description: 'Irha\'s pride and joy: 36-hour slow fermented artisan sourdough bread with a wild yeast starter. Crispy, blistered crust with a soft, open, tangy crumb.',
    price: 750,
    category: 'sourdough',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 64,
    features: ['36-Hour Fermented', 'Wild Yeast Starter', 'Perfect Blistered Crust'],
    isSourdough: true
  },
  {
    id: 's2',
    name: 'Sourdough Braided Challah',
    description: 'The golden centerpiece! An exceptionally soft, braided egg bread with a touch of honey, crafted with our sourdough culture for a unique hint of complexity. Inspired by our official Goldilocks logo.',
    price: 650,
    category: 'sourdough',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 38,
    features: ['Our Logo Bread', 'Soft Braided Crumb', 'Raw Local Honey'],
    isSourdough: true
  },
  {
    id: 's3',
    name: 'Sourdough Rosemary & Sea Salt Loaf',
    description: 'Our classic slow-fermented sourdough infused with aromatic fresh garden rosemary and topped with flaky Maldon sea salt.',
    price: 850,
    category: 'sourdough',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 22,
    features: ['Fresh Rosemary', 'Maldon Salt Flakes', '36-Hour Fermented'],
    isSourdough: true
  },
  {
    id: 's4',
    name: 'Roasted Garlic & Kalamata Olive Sourdough',
    description: 'A savory masterpiece loaded with slow-roasted, caramelized garlic cloves and brine-cured Kalamata olive chunks.',
    price: 900,
    category: 'sourdough',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 19,
    features: ['Caramelized Garlic', 'Kalamata Olives', 'Rich Savory Crust'],
    isSourdough: true
  },

  // SEASONAL PIES
  {
    id: 'p1',
    name: 'Sourdough Apple Galette',
    description: 'Flaky sourdough pastry crust hand-folded over fresh, thinly sliced tart apples tossed in cinnamon, brown sugar, and real butter.',
    price: 1200,
    category: 'pies',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 15,
    features: ['Rustic Hand-Folded', 'Sourdough Pastry', 'Cinnamon Apples']
  },
  {
    id: 'p2',
    name: 'Gourmet Pecan Fudge Pie',
    description: 'A buttery, flaky pie shell filled with a decadent mixture of toasted southern pecans and dark chocolate fudge. Unbelievably rich.',
    price: 2200,
    category: 'pies',
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 12,
    features: ['Buttery Flaky Crust', 'Toasted Pecans', 'Fudge Center']
  },
  {
    id: 'p3',
    name: 'Flaky Peach & Berry Seasonal Pie',
    description: 'Our signature seasonal pie packed with sweet ripe summer peaches and fresh plump forest berries, baked under an ornate lattice crust.',
    price: 1950,
    category: 'pies',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 9,
    features: ['Lattice Pastry Art', 'Fresh Seasonal Fruit', 'Served Warm']
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Aisha Khan',
    rating: 5,
    date: 'July 5, 2026',
    comment: 'The classic sourdough is literally out of this world! It has the most perfect crispy crust and sour tang. Reminds me of the bakes I had in San Francisco. Irha, you are a magician!',
    product: 'Signature Classic Sourdough Loaf'
  },
  {
    id: 'r2',
    name: 'Zainab Jamil',
    rating: 5,
    date: 'June 28, 2026',
    comment: 'Oh my god, the Chocolatechip Nutella Cookie is a dream! The center was so warm and gooey even hours after delivery. Pre-ordered for my sister\'s birthday and everyone was obsessed.',
    product: 'Chocolatechip Nutella Cookie'
  },
  {
    id: 'r3',
    name: 'Hamza Malik',
    rating: 5,
    date: 'June 15, 2026',
    comment: 'The Dark Chocolate Pistachio Cream Brownie is a masterpiece. The pistachio cream is authentic, not fake green syrup. Highly recommend pre-ordering. Two days notice is fully worth the wait!',
    product: 'Dark Chocolate Pistachio Cream Brownie'
  }
];

export const FAQS = [
  {
    question: 'Why do you require 2 days advance notice for pre-orders?',
    answer: 'Everything is baked to order in small batches in Irha\'s cozy home kitchen. Sourdough bakes require a 36-hour slow fermentation process, and other pastries are prepared from scratch with fresh ingredients. This ensures you receive the freshest, most premium bakes possible!'
  },
  {
    question: 'How does pickup and delivery work?',
    answer: 'We offer home delivery within Lahore (delivery fee calculated at checkout) and free self-pickup from our home kitchen. When checkout is completed, you can choose your preferred option and pick an available time slot.'
  },
  {
    question: 'Can I send bakes as a gift?',
    answer: 'Yes, absolutely! At checkout, select delivery, provide the recipient\'s address, and specify a custom message in the special instructions. We\'ll write a beautiful hand-written card for them!'
  },
  {
    question: 'How should I store and reheat my bakes?',
    answer: 'Cookies and brownies can be stored in an airtight container for up to 5 days. For that gooey molten center, microwave cookies for 10-15 seconds or warm brownies in the oven at 150°C for 5 minutes. Sourdough bread should be stored in a paper bag or breadbox and toasted for best results.'
  }
];
