// Menu data for CodeAIBC Coffee Shop
// Every item uses the same fields:
// id, name, category, price, description, image

const menu = [
  // ---------- Coffee Beans ----------
  {
    id: 1,
    name: "Ethiopian Yirgacheffe Beans",
    category: "Coffee Beans",
    price: 18.99,
    description: "250g bag. Bright, floral and citrusy light roast.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600"
  },
  {
    id: 2,
    name: "Colombian Supremo Beans",
    category: "Coffee Beans",
    price: 16.49,
    description: "250g bag. Balanced medium roast with caramel notes.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600"
  },
  {
    id: 3,
    name: "Brazil Santos Beans",
    category: "Coffee Beans",
    price: 14.99,
    description: "250g bag. Smooth, nutty dark roast for espresso.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600"
  },
  {
    id: 4,
    name: "Sumatra Mandheling Beans",
    category: "Coffee Beans",
    price: 17.25,
    description: "250g bag. Earthy, full-bodied dark roast.",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600"
  },
  {
    id: 5,
    name: "House Blend Beans 1kg",
    category: "Coffee Beans",
    price: 39.99,
    description: "1kg bag. Our everyday blend, great value for home.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600"
  },
  {
    id: 6,
    name: "Decaf Swiss Water Beans",
    category: "Coffee Beans",
    price: 15.75,
    description: "250g bag. Full flavour with 99.9% caffeine removed.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600"
  },
  {
    id: 7,
    name: "Ground Espresso Blend",
    category: "Coffee Beans",
    price: 13.50,
    description: "250g ground coffee, finely ground for espresso machines.",
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600"
  },
  {
    id: 8,
    name: "Ground Filter Blend",
    category: "Coffee Beans",
    price: 12.50,
    description: "250g ground coffee, medium grind for drip and pour-over.",
    image: "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600"
  },

  // ---------- Hot Coffee ----------
  {
    id: 9,
    name: "Espresso",
    category: "Hot Coffee",
    price: 2.50,
    description: "Rich double shot of espresso.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600"
  },
  {
    id: 10,
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 3.75,
    description: "Espresso with steamed milk and thick foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
  },
  {
    id: 11,
    name: "Caffe Latte",
    category: "Hot Coffee",
    price: 3.95,
    description: "Smooth espresso with lots of steamed milk.",
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600"
  },
  {
    id: 12,
    name: "Mocha",
    category: "Hot Coffee",
    price: 4.25,
    description: "Espresso, chocolate and steamed milk, topped with cream.",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600"
  },
  {
    id: 13,
    name: "Americano",
    category: "Hot Coffee",
    price: 3.00,
    description: "Espresso diluted with hot water for a clean taste.",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600"
  },
  {
    id: 14,
    name: "Flat White",
    category: "Hot Coffee",
    price: 3.85,
    description: "Velvety microfoam over a double ristretto.",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600"
  },

  // ---------- Iced Coffee ----------
  {
    id: 15,
    name: "Iced Latte",
    category: "Iced Coffee",
    price: 4.25,
    description: "Espresso over ice with cold milk.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600"
  },
  {
    id: 16,
    name: "Cold Brew",
    category: "Iced Coffee",
    price: 4.50,
    description: "Slow-steeped coffee served over ice.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 17,
    name: "Iced Mocha",
    category: "Iced Coffee",
    price: 4.75,
    description: "Chocolate, espresso and cold milk on ice.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=600"
  },

  // ---------- Tea ----------
  {
    id: 18,
    name: "Green Tea",
    category: "Tea",
    price: 2.75,
    description: "Light and grassy Japanese green tea.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600"
  },
  {
    id: 19,
    name: "Chai Latte",
    category: "Tea",
    price: 3.95,
    description: "Spiced black tea with steamed milk.",
    image: "https://images.unsplash.com/photo-1578899952107-9d6c7c6e3cf5?w=600"
  },

  // ---------- Bakery ----------
  {
    id: 20,
    name: "Butter Croissant",
    category: "Bakery",
    price: 3.25,
    description: "Flaky, buttery and freshly baked every morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600"
  },
  {
    id: 21,
    name: "Chocolate Muffin",
    category: "Bakery",
    price: 3.50,
    description: "Moist muffin packed with dark chocolate chunks.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600"
  },

  // ---------- Sandwich ----------
  {
    id: 22,
    name: "Club Sandwich",
    category: "Sandwich",
    price: 7.50,
    description: "Chicken, bacon, lettuce and tomato on toasted bread.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
  }
];

// Find one menu item by its id (used by store.js and app.js)
function getMenuItem(id) {
  return menu.find((item) => item.id === Number(id)) || null;
}