// Store helpers: localStorage data, auth, cart, favorites, orders, reviews, points
const KEYS = {
  users: 'bb_users',
  session: 'bb_session',
  cart: 'bb_cart',
  favorites: 'bb_favorites',
  orders: 'bb_orders',
  reviews: 'bb_reviews'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- Users & Auth ----------
function users() {
  const list = readJSON(KEYS.users, null);
  if (list) return list;
  // Seed an admin account and a demo customer
  const seed = [
    { name: 'Admin', email: 'admin@brewbean.com', password: 'admin123', role: 'admin', points: 0 },
    { name: 'Demo User', email: 'demo@brewbean.com', password: 'demo123', role: 'customer', points: 50 }
  ];
  writeJSON(KEYS.users, seed);
  return seed;
}

function saveUsers(list) {
  writeJSON(KEYS.users, list);
}

function currentUser() {
  const email = localStorage.getItem(KEYS.session);
  if (!email) return null;
  return users().find(u => u.email === email) || null;
}

function login(email, password) {
  const user = users().find(u => u.email === email.trim().toLowerCase() && u.password === password);
  if (!user) return { ok: false, message: 'Wrong email or password.' };
  localStorage.setItem(KEYS.session, user.email);
  return { ok: true, user };
}

function signup(name, email, password) {
  const clean = email.trim().toLowerCase();
  const list = users();
  if (list.some(u => u.email === clean)) {
    return { ok: false, message: 'This email is already registered.' };
  }
  const user = { name: name.trim(), email: clean, password, role: 'customer', points: 10 };
  list.push(user);
  saveUsers(list);
  localStorage.setItem(KEYS.session, user.email);
  return { ok: true, user };
}

function logout() {
  localStorage.removeItem(KEYS.session);
}

// ---------- Cart ----------
function cart() {
  return readJSON(KEYS.cart, []);
}

function saveCart(list) {
  writeJSON(KEYS.cart, list);
}

function addToCart(itemId) {
  const list = cart();
  const found = list.find(i => i.id === itemId);
  if (found) found.qty += 1;
  else list.push({ id: itemId, qty: 1 });
  saveCart(list);
}

function updateQty(itemId, qty) {
  let list = cart();
  if (qty <= 0) list = list.filter(i => i.id !== itemId);
  else {
    const found = list.find(i => i.id === itemId);
    if (found) found.qty = qty;
  }
  saveCart(list);
}

function clearCart() {
  saveCart([]);
}

// ---------- Favorites ----------
function favorites() {
  return readJSON(KEYS.favorites, []);
}

function saveFavorites(list) {
  writeJSON(KEYS.favorites, list);
}

function toggleFavorite(itemId) {
  let list = favorites();
  if (list.includes(itemId)) list = list.filter(id => id !== itemId);
  else list.push(itemId);
  saveFavorites(list);
  return list.includes(itemId);
}

// ---------- Orders ----------
function orders() {
  return readJSON(KEYS.orders, []);
}

function saveOrders(list) {
  writeJSON(KEYS.orders, list);
}

function getOrderById(id) {
  return orders().find(o => o.id === id) || null;
}

function placeOrder(customerName, pickupType, note) {
  const user = currentUser();
  const items = cart();
  if (!items.length) return { ok: false, message: 'Your cart is empty.' };

  const detailed = items.map(i => {
    const item = MENU_ITEMS.find(m => m.id === i.id);
    return { id: i.id, name: item.name, price: item.price, qty: i.qty };
  });
  const total = detailed.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = {
    id: 'ORD' + Date.now().toString().slice(-6),
    customer: customerName,
    email: user ? user.email : 'guest',
    items: detailed,
    total: Number(total.toFixed(2)),
    pickupType: pickupType,
    note: note || '',
    status: 'Received',
    createdAt: new Date().toISOString()
  };

  const list = orders();
  list.unshift(order);
  saveOrders(list);
  clearCart();

  // Loyalty points: 1 point per dollar spent
  if (user) addPoints(user.email, Math.floor(total));

  return { ok: true, order };
}

function updateOrderStatus(orderId, status) {
  const list = orders();
  const order = list.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    saveOrders(list);
  }
}

// ---------- Reviews ----------
function reviews() {
  const list = readJSON(KEYS.reviews, null);
  if (list) return list;
  writeJSON(KEYS.reviews, SEED_REVIEWS);
  return SEED_REVIEWS.slice();
}

function addReview(name, rating, text) {
  const list = reviews();
  list.unshift({
    id: Date.now(),
    name: name.trim() || 'Guest',
    rating: rating,
    text: text.trim(),
    date: new Date().toISOString().slice(0, 10)
  });
  writeJSON(KEYS.reviews, list);
}

// ---------- Loyalty points ----------
function addPoints(email, amount) {
  const list = users();
  const user = list.find(u => u.email === email);
  if (user) {
    user.points = (user.points || 0) + amount;
    saveUsers(list);
  }
}

function getPoints(email) {
  const user = users().find(u => u.email === email);
  return user ? user.points || 0 : 0;
}