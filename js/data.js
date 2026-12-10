// Demo menu data. Images are public Unsplash photos.
const MENU_ITEMS = [
  {
    id: 1, name: "Classic Espresso", category: "Hot Coffee", price: 150, rating: 4.7,
    desc: "A bold, rich shot of our signature dark roast.",
    tags: ["Strong", "Caffeine+"],
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2, name: "Cappuccino", category: "Hot Coffee", price: 220, rating: 4.8,
    desc: "Equal parts espresso, steamed milk and velvety foam.",
    tags: ["Creamy", "Bestseller"],
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3, name: "Caffe Latte", category: "Hot Coffee", price: 240, rating: 4.6,
    desc: "Smooth espresso blended with plenty of steamed milk.",
    tags: ["Smooth"],
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4, name: "Flat White", category: "Hot Coffee", price: 230, rating: 4.5,
    desc: "A double ristretto topped with silky micro-foam.",
    tags: ["Velvety"],
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5, name: "Mocha Delight", category: "Hot Coffee", price: 260, rating: 4.7,
    desc: "Espresso, dark chocolate and milk, finished with cream.",
    tags: ["Chocolatey", "Sweet"],
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6, name: "Iced Caramel Macchiato", category: "Cold Coffee", price: 280, rating: 4.9,
    desc: "Vanilla milk over ice, espresso poured on top, caramel drizzle.",
    tags: ["Iced", "Bestseller"],
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7, name: "Cold Brew", category: "Cold Coffee", price: 250, rating: 4.6,
    desc: "Slow-steeped for 18 hours for a smooth, low-acid taste.",
    tags: ["Refreshing"],
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8, name: "Vanilla Iced Latte", category: "Cold Coffee", price: 260, rating: 4.4,
    desc: "Chilled espresso, milk and a hint of vanilla syrup.",
    tags: ["Iced"],
    image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9, name: "Frappuccino", category: "Cold Coffee", price: 300, rating: 4.8,
    desc: "Blended coffee with ice, cream and your choice of flavor.",
    tags: ["Blended", "Sweet"],
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10, name: "Butter Croissant", category: "Bakery", price: 180, rating: 4.5,
    desc: "Flaky, golden and baked fresh every morning.",
    tags: ["Fresh"],
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11, name: "Chocolate Muffin", category: "Bakery", price: 160, rating: 4.4,
    desc: "Moist chocolate muffin with a molten center.",
    tags: ["Sweet"],
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12, name: "Blueberry Cheesecake", category: "Desserts", price: 320, rating: 4.7,
    desc: "Creamy cheesecake on a biscuit base with blueberry topping.",
    tags: ["Dessert"],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
  }
];

const ADD_ONS = [
  { id: "shot", label: "Extra shot", price: 40 },
  { id: "oat", label: "Oat milk", price: 50 },
  { id: "syrup", label: "Flavor syrup", price: 30 },
  { id: "whip", label: "Whipped cream", price: 25 }
];

const SIZES = [
  { id: "S", label: "Small", extra: 0 },
  { id: "M", label: "Medium", extra: 40 },
  { id: "L", label: "Large", extra: 80 }
];

const STATUS_STEPS = ["placed", "preparing", "ready", "delivered"];

const DEMO_REVIEWS = [
  { name: "Ayesha", rating: 5, text: "Best cappuccino in town! The foam is perfect.", date: "2025-01-12" },
  { name: "Hamza", rating: 4, text: "Love the cold brew. Cozy place to work from.", date: "2025-02-03" },
  { name: "Sara", rating: 5, text: "Blueberry cheesecake is heavenly. Will come back!", date: "2025-02-20" }
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80"
];