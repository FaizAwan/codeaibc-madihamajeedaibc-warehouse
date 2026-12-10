/* ============================================================
   CodeAIBC Coffee Shop - demo menu data
   Prices are in PKR (Pakistani Rupees). Images are public
   Unsplash links, so they load without any local files.
   ============================================================ */

const MENU = [
  // ---------- Hot Coffee ----------
  {
    id: "c1",
    name: "Espresso",
    category: "Hot Coffee",
    price: 250,
    description: "Bold, concentrated shot of freshly ground beans.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600"
  },
  {
    id: "c2",
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 450,
    description: "Equal parts espresso, steamed milk and velvety foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
  },
  {
    id: "c3",
    name: "Caffe Latte",
    category: "Hot Coffee",
    price: 480,
    description: "Smooth espresso topped with silky steamed milk.",
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600"
  },
  {
    id: "c4",
    name: "Flat White",
    category: "Hot Coffee",
    price: 470,
    description: "Double ristretto with micro-foamed milk for a rich taste.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600"
  },
  {
    id: "c5",
    name: "Americano",
    category: "Hot Coffee",
    price: 320,
    description: "Espresso diluted with hot water for a clean, light cup.",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600"
  },
  {
    id: "c6",
    name: "Mocha",
    category: "Hot Coffee",
    price: 520,
    description: "Espresso, dark chocolate and steamed milk with cream.",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600"
  },
  {
    id: "c7",
    name: "Caramel Macchiato",
    category: "Hot Coffee",
    price: 540,
    description: "Vanilla milk, espresso and a drizzle of caramel.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600"
  },
  {
    id: "c8",
    name: "Hazelnut Latte",
    category: "Hot Coffee",
    price: 500,
    description: "Latte flavoured with roasted hazelnut syrup.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600"
  },
  {
    id: "c9",
    name: "Turkish Coffee",
    category: "Hot Coffee",
    price: 380,
    description: "Finely ground coffee brewed slowly with cardamom.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600"
  },

  // ---------- Iced Coffee ----------
  {
    id: "i1",
    name: "Iced Latte",
    category: "Iced Coffee",
    price: 480,
    description: "Chilled espresso over ice with cold milk.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600"
  },
  {
    id: "i2",
    name: "Iced Americano",
    category: "Iced Coffee",
    price: 350,
    description: "Crisp espresso poured over ice and cold water.",
    image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600"
  },
  {
    id: "i3",
    name: "Cold Brew",
    category: "Iced Coffee",
    price: 420,
    description: "Coffee steeped slowly for 18 hours, smooth and sweet.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: "i4",
    name: "Iced Mocha",
    category: "Iced Coffee",
    price: 530,
    description: "Chocolate, espresso and milk blended over ice.",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc05c54?w=600"
  },
  {
    id: "i5",
    name: "Vanilla Frappe",
    category: "Iced Coffee",
    price: 560,
    description: "Blended ice, coffee and vanilla topped with cream.",
    image: "https://images.unsplash.com/photo-1572286258217-215a5c6e8a71?w=600"
  },
  {
    id: "i6",
    name: "Caramel Frappe",
    category: "Iced Coffee",
    price: 580,
    description: "Frozen coffee blended with caramel and whipped cream.",
    image: "https://images.unsplash.com/photo-1600788907416-456578634209?w=600"
  },

  // ---------- Tea ----------
  {
    id: "t1",
    name: "Green Tea",
    category: "Tea",
    price: 200,
    description: "Light and refreshing green tea leaves.",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600"
  },
  {
    id: "t2",
    name: "Masala Chai",
    category: "Tea",
    price: 180,
    description: "Strong milk tea spiced with ginger and cardamom.",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600"
  },
  {
    id: "t3",
    name: "Chamomile Tea",
    category: "Tea",
    price: 220,
    description: "Calming herbal infusion with a gentle floral note.",
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600"
  },
  {
    id: "t4",
    name: "Matcha Latte",
    category: "Tea",
    price: 490,
    description: "Japanese matcha whisked with steamed milk.",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600"
  },

  // ---------- Bakery ----------
  {
    id: "b1",
    name: "Croissant",
    category: "Bakery",
    price: 260,
    description: "Buttery, flaky French croissant baked fresh every morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600"
  },
  {
    id: "b2",
    name: "Chocolate Muffin",
    category: "Bakery",
    price: 230,
    description: "Soft muffin loaded with dark chocolate chips.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600"
  },
  {
    id: "b3",
    name: "Blueberry Cheesecake",
    category: "Bakery",
    price: 390,
    description: "Creamy cheesecake topped with fresh blueberry sauce.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"
  },
  {
    id: "b4",
    name: "Chocolate Brownie",
    category: "Bakery",
    price: 210,
    description: "Fudgy, rich brownie with a crisp top.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
  },
  {
    id: "b5",
    name: "Cinnamon Roll",
    category: "Bakery",
    price: 300,
    description: "Warm, gooey roll swirled with cinnamon and icing.",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600"
  },

  // ---------- Sandwiches ----------
  {
    id: "s1",
    name: "Chicken Club Sandwich",
    category: "Sandwiches",
    price: 620,
    description: "Grilled chicken, bacon, egg and fresh veggies on toast.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
  },
  {
    id: "s2",
    name: "Veggie Panini",
    category: "Sandwiches",
    price: 540,
    description: "Pressed ciabatta with grilled vegetables and pesto.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600"
  },
  {
    id: "s3",
    name: "Grilled Cheese",
    category: "Sandwiches",
    price: 480,
    description: "Golden toasted bread with melted cheddar and mozzarella.",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600"
  }
];