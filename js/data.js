// Menu data for the coffee shop.
// Every item has: id, name, category, price, description, image.
// store.js and app.js read this array, so keep the same field names.

const MENU = [
  // ---------- Hot Coffee ----------
  { id: 1, name: "Espresso", category: "Hot Coffee", price: 2.5, description: "A bold, concentrated shot of espresso.", image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600" },
  { id: 2, name: "Cappuccino", category: "Hot Coffee", price: 3.8, description: "Equal parts espresso, steamed milk and foam.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600" },
  { id: 3, name: "Caffe Latte", category: "Hot Coffee", price: 4.2, description: "Smooth espresso with lots of steamed milk.", image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600" },
  { id: 4, name: "Americano", category: "Hot Coffee", price: 3.0, description: "Espresso diluted with hot water.", image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600" },
  { id: 5, name: "Mocha", category: "Hot Coffee", price: 4.5, description: "Espresso, chocolate and steamed milk.", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600" },
  { id: 6, name: "Caramel Macchiato", category: "Hot Coffee", price: 4.7, description: "Vanilla milk topped with espresso and caramel drizzle.", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600" },
  { id: 7, name: "Hazelnut Latte", category: "Hot Coffee", price: 4.4, description: "Latte with a rich hazelnut flavour.", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600" },
  { id: 8, name: "Turkish Coffee", category: "Hot Coffee", price: 3.2, description: "Finely ground coffee brewed slowly in a cezve.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600" },
  { id: 9, name: "Flat White", category: "Hot Coffee", price: 4.0, description: "Velvety microfoam over a double ristretto.", image: "https://images.unsplash.com/photo-1572286258217-215b5e4ce6e4?w=600" },
  { id: 10, name: "Cortado", category: "Hot Coffee", price: 3.6, description: "Espresso cut with an equal amount of warm milk.", image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600" },
  { id: 11, name: "Vanilla Latte", category: "Hot Coffee", price: 4.3, description: "Classic latte sweetened with vanilla syrup.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600" },
  { id: 12, name: "Irish Coffee", category: "Hot Coffee", price: 5.2, description: "Hot coffee with a splash of whiskey and cream.", image: "https://images.unsplash.com/photo-1542181961-9590d0c79dab?w=600" },
  { id: 13, name: "Dirty Chai Latte", category: "Hot Coffee", price: 4.6, description: "Chai tea with a shot of espresso.", image: "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=600" },
  { id: 14, name: "Long Black", category: "Hot Coffee", price: 3.1, description: "Double espresso poured over hot water.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600" },
  { id: 15, name: "Pumpkin Spice Latte", category: "Hot Coffee", price: 4.9, description: "Seasonal latte with pumpkin pie spice.", image: "https://images.unsplash.com/photo-1514032862-0e8f1f5d9d2d?w=600" },

  // ---------- Iced Coffee ----------
  { id: 16, name: "Iced Latte", category: "Iced Coffee", price: 4.2, description: "Chilled espresso with cold milk over ice.", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600" },
  { id: 17, name: "Cold Brew", category: "Iced Coffee", price: 4.0, description: "Coffee steeped slowly in cold water for 16 hours.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600" },
  { id: 18, name: "Iced Mocha", category: "Iced Coffee", price: 4.8, description: "Chocolate, espresso and milk served over ice.", image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600" },
  { id: 19, name: "Frappe", category: "Iced Coffee", price: 5.0, description: "Blended iced coffee with a creamy texture.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600" },
  { id: 20, name: "Caramel Frappe", category: "Iced Coffee", price: 5.3, description: "Blended coffee topped with caramel sauce.", image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600" },
  { id: 21, name: "Iced Americano", category: "Iced Coffee", price: 3.4, description: "Espresso poured over cold water and ice.", image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600" },
  { id: 22, name: "Iced Caramel Macchiato", category: "Iced Coffee", price: 4.9, description: "Layered milk, ice, espresso and caramel.", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600" },
  { id: 23, name: "Vanilla Cold Brew", category: "Iced Coffee", price: 4.6, description: "Cold brew sweetened with vanilla syrup.", image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600" },
  { id: 24, name: "Iced Hazelnut Latte", category: "Iced Coffee", price: 4.5, description: "Iced latte with hazelnut syrup.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600" },
  { id: 25, name: "Coffee Frappuccino", category: "Iced Coffee", price: 5.1, description: "Sweet blended coffee with whipped cream.", image: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=600" },
  { id: 26, name: "Iced Flat White", category: "Iced Coffee", price: 4.4, description: "Double ristretto with chilled milk over ice.", image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=600" },
  { id: 27, name: "Iced Chai Latte", category: "Iced Coffee", price: 4.3, description: "Spiced chai tea with cold milk and ice.", image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=600" },
  { id: 28, name: "Affogato", category: "Iced Coffee", price: 5.5, description: "A scoop of vanilla gelato drowned in espresso.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600" },
  { id: 29, name: "Nitro Cold Brew", category: "Iced Coffee", price: 5.4, description: "Smooth cold brew infused with nitrogen.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600" },
  { id: 30, name: "Mint Mojito Iced Tea", category: "Iced Coffee", price: 3.9, description: "Refreshing iced tea with fresh mint.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600" },

  // ---------- Tea ----------
  { id: 31, name: "Green Tea", category: "Tea", price: 2.6, description: "Light and fresh green tea leaves.", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600" },
  { id: 32, name: "Black Tea", category: "Tea", price: 2.4, description: "Classic full-bodied black tea.", image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600" },
  { id: 33, name: "Chamomile Tea", category: "Tea", price: 2.7, description: "Calming herbal tea with soft floral notes.", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600" },
  { id: 34, name: "Masala Chai", category: "Tea", price: 3.1, description: "Black tea simmered with ginger and spices.", image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600" },
  { id: 35, name: "Matcha Latte", category: "Tea", price: 4.6, description: "Stone-ground matcha whisked with steamed milk.", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600" },
  { id: 36, name: "Earl Grey", category: "Tea", price: 2.5, description: "Black tea flavoured with bergamot.", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600" },
  { id: 37, name: "Peppermint Tea", category: "Tea", price: 2.5, description: "Cooling peppermint leaves steeped in hot water.", image: "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=600" },
  { id: 38, name: "Lemon Ginger Tea", category: "Tea", price: 2.8, description: "Zesty lemon with warm ginger root.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&sat=-100" },
  { id: 39, name: "Iced Peach Tea", category: "Tea", price: 3.3, description: "Black tea with sweet peach flavour over ice.", image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=600&hue=30" },
  { id: 40, name: "Hot Chocolate", category: "Tea", price: 3.9, description: "Rich cocoa with steamed milk and whipped cream.", image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600" },

  // ---------- Bakery ----------
  { id: 41, name: "Butter Croissant", category: "Bakery", price: 2.9, description: "Flaky, buttery layers baked fresh every morning.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600" },
  { id: 42, name: "Chocolate Muffin", category: "Bakery", price: 3.2, description: "Soft muffin packed with dark chocolate chips.", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600" },
  { id: 43, name: "Blueberry Muffin", category: "Bakery", price: 3.2, description: "Moist muffin bursting with blueberries.", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600" },
  { id: 44, name: "Cinnamon Roll", category: "Bakery", price: 3.6, description: "Warm roll swirled with cinnamon and icing.", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600" },
  { id: 45, name: "Chocolate Chip Cookie", category: "Bakery", price: 2.2, description: "Crisp outside, chewy inside, loaded with chocolate.", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600" },
  { id: 46, name: "Banana Bread Slice", category: "Bakery", price: 3.4, description: "Homemade banana bread with walnuts.", image: "https://images.unsplash.com/photo-1605475128023-f1e51e8ebf7f?w=600" },
  { id: 47, name: "Red Velvet Cupcake", category: "Bakery", price: 3.8, description: "Velvety red sponge with cream cheese frosting.", image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600" },
  { id: 48, name: "Cheesecake Slice", category: "Bakery", price: 4.8, description: "Creamy New York style cheesecake.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600" },
  { id: 49, name: "Brownie", category: "Bakery", price: 3.0, description: "Fudgy chocolate brownie with a crackly top.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
  { id: 50, name: "Danish Pastry", category: "Bakery", price: 3.5, description: "Light pastry filled with fruit and custard.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600" },

  // ---------- Sandwich ----------
  { id: 51, name: "Club Sandwich", category: "Sandwich", price: 6.5, description: "Turkey, bacon, lettuce and tomato on toasted bread.", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600" },
  { id: 52, name: "Chicken Panini", category: "Sandwich", price: 6.9, description: "Grilled chicken, pesto and mozzarella pressed panini.", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&sat=20" },
  { id: 53, name: "Veggie Wrap", category: "Sandwich", price: 5.8, description: "Hummus, cucumber, peppers and greens in a tortilla.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600" },
  { id: 54, name: "Caprese Sandwich", category: "Sandwich", price: 6.2, description: "Fresh mozzarella, tomato and basil on ciabatta.", image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3?w=600" },
  { id: 55, name: "Ham and Cheese Toastie", category: "Sandwich", price: 5.5, description: "Classic toasted sandwich with melted cheese.", image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600" },
  { id: 56, name: "Tuna Melt", category: "Sandwich", price: 6.0, description: "Tuna salad topped with melted cheddar.", image: "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=600" },
  { id: 57, name: "Egg Bagel Sandwich", category: "Sandwich", price: 5.9, description: "Fried egg, cheese and avocado on a toasted bagel.", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600" },
  { id: 58, name: "Avocado Toast", category: "Sandwich", price: 6.4, description: "Smashed avocado, chilli flakes and seeds on sourdough.", image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600" },
  { id: 59, name: "Smoked Salmon Bagel", category: "Sandwich", price: 7.5, description: "Cream cheese, smoked salmon and capers on a bagel.", image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600" },
  { id: 60, name: "BLT Sandwich", category: "Sandwich", price: 6.1, description: "Crispy bacon, lettuce and tomato with mayo.", image: "https://images.unsplash.com/photo-1619860860774-1e2e17343432?w=600" }
];

// Lookup helper used by store.js and app.js.
function getMenuItem(id) {
  return MENU.find(item => item.id === Number(id)) || null;
}