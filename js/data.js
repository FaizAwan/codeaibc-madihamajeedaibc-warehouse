// Demo data for the coffee shop (menu items use public Unsplash photos)
const MENU_ITEMS = [
  {
    id: 'espresso',
    name: 'Classic Espresso',
    category: 'Hot Coffee',
    price: 2.5,
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600',
    description: 'A bold, rich shot of our house espresso blend.',
    popular: true
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Hot Coffee',
    price: 3.8,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600',
    description: 'Equal parts espresso, steamed milk and velvety foam.',
    popular: true
  },
  {
    id: 'latte',
    name: 'Caffe Latte',
    category: 'Hot Coffee',
    price: 4.2,
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600',
    description: 'Smooth espresso with a generous layer of steamed milk.',
    popular: false
  },
  {
    id: 'mocha',
    name: 'Chocolate Mocha',
    category: 'Hot Coffee',
    price: 4.5,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600',
    description: 'Espresso meets dark chocolate and steamed milk.',
    popular: true
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Hot Coffee',
    price: 3.0,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
    description: 'Espresso diluted with hot water for a clean, long flavour.',
    popular: false
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'Cold Coffee',
    price: 4.0,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600',
    description: 'Slow-steeped for 18 hours, served over ice.',
    popular: true
  },
  {
    id: 'iced-latte',
    name: 'Iced Vanilla Latte',
    category: 'Cold Coffee',
    price: 4.6,
    image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600',
    description: 'Vanilla syrup, espresso, cold milk and plenty of ice.',
    popular: false
  },
  {
    id: 'frappe',
    name: 'Caramel Frappe',
    category: 'Cold Coffee',
    price: 5.2,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600',
    description: 'Blended ice, coffee and caramel drizzle with whipped cream.',
    popular: true
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    category: 'Snacks',
    price: 2.8,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600',
    description: 'Flaky, golden and baked fresh every morning.',
    popular: false
  },
  {
    id: 'brownie',
    name: 'Fudge Brownie',
    category: 'Snacks',
    price: 3.2,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600',
    description: 'Rich, dense and loaded with dark chocolate chunks.',
    popular: true
  },
  {
    id: 'muffin',
    name: 'Blueberry Muffin',
    category: 'Snacks',
    price: 2.9,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600',
    description: 'Soft crumb packed with juicy blueberries.',
    popular: false
  },
  {
    id: 'sandwich',
    name: 'Turkey Club Sandwich',
    category: 'Snacks',
    price: 6.5,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
    description: 'Turkey, bacon, lettuce and tomato on toasted sourdough.',
    popular: false
  }
];

const CATEGORIES = ['All', 'Hot Coffee', 'Cold Coffee', 'Snacks'];

const ORDER_STATUSES = ['Received', 'Preparing', 'Ready', 'Delivered'];

const SEED_REVIEWS = [
  { id: 1, name: 'Ayesha', rating: 5, text: 'Best cappuccino in town. The foam is perfect!', date: '2025-01-10' },
  { id: 2, name: 'Omar', rating: 4, text: 'Cozy place to work. The cold brew is amazing.', date: '2025-02-02' },
  { id: 3, name: 'Sara', rating: 5, text: 'The brownies are dangerously good.', date: '2025-02-14' }
];