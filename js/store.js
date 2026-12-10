// Simple data layer. Everything is saved in localStorage so the app works without a backend.
const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem("bb_" + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem("bb_" + key, JSON.stringify(value));
  },

  // ----- Users & auth -----
  users() {
    const list = this.get("users", null);
    if (list) return list;
    const seed = [
      { id: 1, name: "Admin", email: "admin@beanbrew.com", password: "admin123", role: "admin", points: 0 }
    ];
    this.set("users", seed);
    return seed;
  },
  saveUsers(list) { this.set("users", list); },
  currentUser() {
    const id = this.get("session", null);
    if (!id) return null;
    return this.users().find(u => u.id === id) || null;
  },
  login(email, password) {
    const user = this.users().find(u => u.email === email.toLowerCase() && u.password === password);
    if (!user) return null;
    this.set("session", user.id);
    return user;
  },
  signup(name, email, password) {
    const list = this.users();
    if (list.some(u => u.email === email.toLowerCase())) return { error: "Email already registered" };
    const user = { id: Date.now(), name, email: email.toLowerCase(), password, role: "customer", points: 0 };
    list.push(user);
    this.saveUsers(list);
    this.set("session", user.id);
    return { user };
  },
  logout() { localStorage.removeItem("bb_session"); },

  // ----- Cart -----
  cart() { return this.get("cart", []); },
  saveCart(c) { this.set("cart", c); },
  addToCart(item) {
    const cart = this.cart();
    const key = [item.id, item.size, (item.addons || []).join(","), item.note || ""].join("|");
    const existing = cart.find(c => c.key === key);
    if (existing) existing.qty += item.qty || 1;
    else cart.push({ ...item, key, qty: item.qty || 1 });
    this.saveCart(cart);
  },
  updateQty(key, delta) {
    let cart = this.cart();
    const line = cart.find(c => c.key === key);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter(c => c.key !== key);
    this.saveCart(cart);
  },
  clearCart() { this.saveCart([]); },

  // ----- Favorites -----
  favorites() { return this.get("favorites", []); },
  toggleFavorite(id) {
    let fav = this.favorites();
    fav = fav.includes(id) ? fav.filter(f => f !== id) : [...fav, id];
    this.set("favorites", fav);
    return fav;
  },

  // ----- Orders -----
  orders() { return this.get("orders", []); },
  saveOrders(list) { this.set("orders", list); },
  placeOrder(data) {
    const orders = this.orders();
    const order = {
      id: "BB" + (1000 + orders.length + 1),
      items: this.cart(),
      total: data.total,
      customer: data.customer,
      phone: data.phone,
      address: data.address,
      payment: data.payment,
      notes: data.notes || "",
      status: "placed",
      userEmail: data.userEmail || "guest",
      createdAt: new Date().toISOString()
    };
    orders.unshift(order);
    this.saveOrders(orders);
    this.clearCart();
    return order;
  },
  updateOrderStatus(id, status) {
    const orders = this.orders();
    const o = orders.find(x => x.id === id);
    if (o) o.status = status;
    this.saveOrders(orders);
  },

  // ----- Reviews -----
  reviews() { return this.get("reviews", DEMO_REVIEWS); },
  addReview(r) {
    const list = this.reviews();
    list.unshift({ ...r, date: new Date().toISOString().slice(0, 10) });
    this.set("reviews", list);
  },

  // ----- Loyalty -----
  addPoints(email, pts) {
    const list = this.users();
    const u = list.find(x => x.email === email);
    if (u) { u.points = (u.points || 0) + pts; this.saveUsers(list); }
  }
};