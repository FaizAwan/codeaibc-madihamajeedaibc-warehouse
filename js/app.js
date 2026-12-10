// UI rendering and event handling for Brew & Bean
const app = document.getElementById('app');
const state = {
  category: 'All',
  search: '',
  sort: 'default'
};

// ---------- Helpers ----------
function money(n) {
  return '$' + Number(n).toFixed(2);
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function stars(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 2200);
}

function updateCartBadge() {
  const count = cart().reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-count').textContent = count;
}

function renderAuthArea() {
  const area = document.getElementById('auth-area');
  const user = currentUser();
  if (user) {
    area.innerHTML = `
      <span class="welcome">Hi, ${escapeHTML(user.name)} <small>(${user.points} pts)</small></span>
      <button class="btn btn-small" id="logout-btn">Logout</button>`;
    document.getElementById('logout-btn').onclick = () => {
      logout();
      toast('Logged out');
      renderAuthArea();
      router();
    };
  } else {
    area.innerHTML = `
      <a href="#login" class="btn btn-small">Login</a>
      <a href="#signup" class="btn btn-small btn-outline">Sign up</a>`;
  }
}

// ---------- Pages ----------
function pageHome() {
  const popular = MENU_ITEMS.filter(m => m.popular).slice(0, 4);
  return `
    <section class="hero">
      <div>
        <h1>Freshly brewed, every single day.</h1>
        <p>Handcrafted coffee, warm pastries and a cozy place to sit. Order ahead and skip the line.</p>
        <div class="hero-actions">
          <a href="#menu" class="btn">Order Now</a>
          <a href="#reviews" class="btn btn-outline">Read Reviews</a>
        </div>
      </div>
      <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900" alt="Coffee cup on a wooden table">
    </section>

    <section class="features-strip">
      <div class="feature"><strong>Fresh Beans</strong><span>Roasted weekly</span></div>
      <div class="feature"><strong>Fast Pickup</strong><span>Order ahead online</span></div>
      <div class="feature"><strong>Loyalty Points</strong><span>Earn on every order</span></div>
      <div class="feature"><strong>Free Wi-Fi</strong><span>Work in comfort</span></div>
    </section>

    <h2 class="section-title">Customer Favourites</h2>
    <div class="grid">${popular.map(productCard).join('')}</div>

    <section class="about">
      <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700" alt="Barista pouring coffee">
      <div>
        <h2>Our Story</h2>
        <p>We started Brew &amp; Bean with one espresso machine and one promise: every cup should taste like it was made just for you. Our beans are sourced directly from small farms and roasted in small batches.</p>
      </div>
    </section>`;
}

function productCard(item) {
  const fav = favorites().includes(item.id);
  return `
    <article class="card">
      <div class="card-img">
        <img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy">
        ${item.popular ? '<span class="tag">Popular</span>' : ''}
        <button class="fav-btn ${fav ? 'active' : ''}" data-fav="${item.id}" aria-label="Toggle favourite">${fav ? '♥' : '♡'}</button>
      </div>
      <div class="card-body">
        <h3>${item.name}</h3>
        <p class="muted">${item.description}</p>
        <div class="card-foot">
          <strong>${money(item.price)}</strong>
          <button class="btn btn-small" data-add="${item.id}">Add to Cart</button>
        </div>
      </div>
    </article>`;
}

function pageMenu() {
  const q = state.search.toLowerCase();
  let items = MENU_ITEMS.filter(m =>
    (state.category === 'All' || m.category === state.category) &&
    (m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q))
  );
  if (state.sort === 'low') items.sort((a, b) => a.price - b.price);
  if (state.sort === 'high') items.sort((a, b) => b.price - a.price);

  return `
    <h1 class="page-title">Our Menu</h1>
    <div class="toolbar">
      <input id="search" type="search" placeholder="Search coffee or snacks..." value="${escapeHTML(state.search)}">
      <select id="sort">
        <option value="default" ${state.sort === 'default' ? 'selected' : ''}>Sort: Default</option>
        <option value="low" ${state.sort === 'low' ? 'selected' : ''}>Price: Low to High</option>
        <option value="high" ${state.sort === 'high' ? 'selected' : ''}>Price: High to Low</option>
      </select>
    </div>
    <div class="chips">
      ${CATEGORIES.map(c => `<button class="chip ${state.category === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div class="grid">
      ${items.length ? items.map(productCard).join('') : '<p class="muted">No items match your search.</p>'}
    </div>`;
}

function pageCart() {
  const items = cart();
  if (!items.length) {
    return `
      <h1 class="page-title">Your Cart</h1>
      <div class="empty">
        <p>Your cart is empty.</p>
        <a href="#menu" class="btn">Browse Menu</a>
      </div>`;
  }
  let total = 0;
  const rows = items.map(i => {
    const item = MENU_ITEMS.find(m => m.id === i.id);
    const line = item.price * i.qty;
    total += line;
    return `
      <div class="cart-row">
        <img src="${item.image}" alt="${escapeHTML(item.name)}">
        <div class="cart-info">
          <strong>${item.name}</strong>
          <span class="muted">${money(item.price)} each</span>
        </div>
        <div class="qty">
          <button data-qty="${item.id}" data-delta="-1">−</button>
          <span>${i.qty}</span>
          <button data-qty="${item.id}" data-delta="1">+</button>
        </div>
        <strong class="line-total">${money(line)}</strong>
        <button class="remove" data-remove="${item.id}" aria-label="Remove">✕</button>
      </div>`;
  }).join('');

  return `
    <h1 class="page-title">Your Cart</h1>
    <div class="cart-wrap">
      <div class="cart-list">${rows}</div>
      <aside class="summary">
        <h3>Order Summary</h3>
        <div class="sum-line"><span>Subtotal</span><span>${money(total)}</span></div>
        <div class="sum-line"><span>Tax (5%)</span><span>${money(total * 0.05)}</span></div>
        <div class="sum-line total"><span>Total</span><span>${money(total * 1.05)}</span></div>
        <a href="#checkout" class="btn btn-block">Proceed to Checkout</a>
        <button class="btn btn-outline btn-block" id="clear-cart">Clear Cart</button>
      </aside>
    </div>`;
}

function pageCheckout() {
  const items = cart();
  if (!items.length) return pageCart();
  const user = currentUser();
  return `
    <h1 class="page-title">Checkout</h1>
    <form id="checkout-form" class="form narrow">
      <label>Full Name
        <input name="name" required value="${user ? escapeHTML(user.name) : ''}">
      </label>
      <label>Pickup or Dine-in
        <select name="pickupType">
          <option>Pickup</option>
          <option>Dine-in</option>
          <option>Delivery</option>
        </select>
      </label>
      <label>Special Instructions
        <textarea name="note" rows="3" placeholder="Less sugar, extra hot..."></textarea>
      </label>
      <label>Payment
        <select name="payment">
          <option>Cash on Pickup</option>
          <option>Card (demo)</option>
          <option>Wallet (demo)</option>
        </select>
      </label>
      <button class="btn btn-block" type="submit">Place Order</button>
      ${user ? '' : '<p class="muted small">Tip: log in to earn loyalty points on this order.</p>'}
    </form>`;
}

function pageOrders() {
  const user = currentUser();
  if (!user) return needLogin('view your orders');
  const mine = orders().filter(o => o.email === user.email);
  if (!mine.length) {
    return `<h1 class="page-title">My Orders</h1><div class="empty"><p>No orders yet.</p><a href="#menu" class="btn">Order something</a></div>`;
  }
  return `
    <h1 class="page-title">My Orders</h1>
    <div class="order-list">
      ${mine.map(orderCard).join('')}
    </div>`;
}

function orderCard(o) {
  const step = ORDER_STATUSES.indexOf(o.status);
  const progress = ((step + 1) / ORDER_STATUSES.length) * 100;
  return `
    <div class="order">
      <div class="order-head">
        <div><strong>${o.id}</strong><br><span class="muted small">${new Date(o.createdAt).toLocaleString()}</span></div>
        <span class="status status-${o.status.toLowerCase()}">${o.status}</span>
      </div>
      <ul class="order-items">
        ${o.items.map(i => `<li>${i.qty} × ${i.name} <span>${money(i.price * i.qty)}</span></li>`).join('')}
      </ul>
      <div class="progress"><div style="width:${progress}%"></div></div>
      <div class="steps">${ORDER_STATUSES.map(s => `<span class="${ORDER_STATUSES.indexOf(s) <= step ? 'on' : ''}">${s}</span>`).join('')}</div>
      <div class="order-foot">
        <span class="muted small">${o.pickupType}${o.note ? ' · ' + escapeHTML(o.note) : ''}</span>
        <strong>${money(o.total)}</strong>
      </div>
    </div>`;
}

function pageFavorites() {
  const ids = favorites();
  if (!ids.length) {
    return `<h1 class="page-title">Favourites</h1><div class="empty"><p>No favourites yet. Tap the ♡ on any item.</p><a href="#menu" class="btn">Go to Menu</a></div>`;
  }
  const items = MENU_ITEMS.filter(m => ids.includes(m.id));
  return `<h1 class="page-title">Favourites</h1><div class="grid">${items.map(productCard).join('')}</div>`;
}

function pageReviews() {
  const user = currentUser();
  return `
    <h1 class="page-title">Customer Reviews</h1>
    <div class="reviews-layout">
      <div class="review-list">
        ${reviews().map(r => `
          <div class="review">
            <div class="review-head"><strong>${escapeHTML(r.name)}</strong><span class="stars">${stars(r.rating)}</span></div>
            <p>${escapeHTML(r.text)}</p>
            <span class="muted small">${r.date}</span>
          </div>`).join('')}
      </div>
      <form id="review-form" class="form">
        <h3>Leave a Review</h3>
        <label>Your Name
          <input name="name" value="${user ? escapeHTML(user.name) : ''}" required>
        </label>
        <label>Rating
          <select name="rating">
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Good</option>
            <option value="3">3 - Okay</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Bad</option>
          </select>
        </label>
        <label>Comment
          <textarea name="text" rows="4" required></textarea>
        </label>
        <button class="btn btn-block" type="submit">Submit Review</button>
      </form>
    </div>`;
}

function pageLogin() {
  return `
    <h1 class="page-title">Login</h1>
    <form id="login-form" class="form narrow">
      <label>Email<input type="email" name="email" required placeholder="demo@brewbean.com"></label>
      <label>Password<input type="password" name="password" required placeholder="demo123"></label>
      <button class="btn btn-block" type="submit">Login</button>
      <p class="muted small">Demo: demo@brewbean.com / demo123 &nbsp;|&nbsp; Admin: admin@brewbean.com / admin123</p>
      <p class="small">New here? <a href="#signup">Create an account</a></p>
    </form>`;
}

function pageSignup() {
  return `
    <h1 class="page-title">Create Account</h1>
    <form id="signup-form" class="form narrow">
      <label>Name<input name="name" required></label>
      <label>Email<input type="email" name="email" required></label>
      <label>Password<input type="password" name="password" minlength="6" required></label>
      <button class="btn btn-block" type="submit">Sign Up</button>
      <p class="small">You get 10 welcome loyalty points!</p>
    </form>`;
}

function pageAdmin() {
  const user = currentUser();
  if (!user || user.role !== 'admin') {
    return `<h1 class="page-title">Admin</h1><div class="empty"><p>Admins only. Please login with an admin account.</p><a href="#login" class="btn">Login</a></div>`;
  }
  const all = orders();
  const revenue = all.reduce((s, o) => s + o.total, 0);
  const customers = users().filter(u => u.role === 'customer');
  return `
    <h1 class="page-title">Admin Dashboard</h1>
    <div class="stats">
      <div class="stat"><span>Total Orders</span><strong>${all.length}</strong></div>
      <div class="stat"><span>Revenue</span><strong>${money(revenue)}</strong></div>
      <div class="stat"><span>Customers</span><strong>${customers.length}</strong></div>
      <div class="stat"><span>Menu Items</span><strong>${MENU_ITEMS.length}</strong></div>
    </div>
    <h2 class="section-title">Manage Orders</h2>
    ${all.length ? `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
          ${all.map(o => `
            <tr>
              <td>${o.id}</td>
              <td>${escapeHTML(o.customer)}</td>
              <td>${o.items.map(i => i.qty + '× ' + i.name).join(', ')}</td>
              <td>${money(o.total)}</td>
              <td>
                <select data-status="${o.id}">
                  ${ORDER_STATUSES.map(s => `<option ${s === o.status ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>` : '<p class="muted">No orders yet.</p>'}`;
}

function needLogin(action) {
  return `<h1 class="page-title">Login required</h1><div class="empty"><p>Please login to ${action}.</p><a href="#login" class="btn">Login</a></div>`;
}

// ---------- Router ----------
const routes = {
  home: pageHome,
  menu: pageMenu,
  cart: pageCart,
  checkout: pageCheckout,
  orders: pageOrders,
  favorites: pageFavorites,
  reviews: pageReviews,
  login: pageLogin,
  signup: pageSignup,
  admin: pageAdmin
};

function router() {
  const page = (location.hash || '#home').slice(1);
  const render = routes[page] || pageHome;
  app.innerHTML = render();
  updateCartBadge();
  renderAuthArea();
  window.scrollTo(0, 0);
  bindPage(page);
}

// ---------- Event binding ----------
function bindPage(page) {
  // Add to cart / favourites (works on any page with product cards)
  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.onclick = () => {
      addToCart(btn.dataset.add);
      updateCartBadge();
      toast('Added to cart ☕');
    };
  });
  document.querySelectorAll('[data-fav]').forEach(btn => {
    btn.onclick = () => {
      const on = toggleFavorite(btn.dataset.fav);
      toast(on ? 'Added to favourites' : 'Removed from favourites');
      router();
    };
  });

  if (page === 'menu') {
    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.onclick = () => { state.category = btn.dataset.cat; router(); };
    });
    const search = document.getElementById('search');
    search.oninput = () => { state.search = search.value; router(); document.getElementById('search').focus(); };
    document.getElementById('sort').onchange = e => { state.sort = e.target.value; router(); };
  }

  if (page === 'cart') {
    document.querySelectorAll('[data-qty]').forEach(btn => {
      btn.onclick = () => {
        const item = cart().find(i => i.id === btn.dataset.qty);
        updateQty(btn.dataset.qty, item.qty + Number(btn.dataset.delta));
        router();
      };
    });
    document.querySelectorAll('[data-remove]').forEach(btn => {
      btn.onclick = () => { updateQty(btn.dataset.remove, 0); router(); };
    });
    const clear = document.getElementById('clear-cart');
    if (clear) clear.onclick = () => { clearCart(); toast('Cart cleared'); router(); };
  }

  if (page === 'checkout') {
    document.getElementById('checkout-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      const result = placeOrder(f.name.value, f.pickupType.value, f.note.value);
      if (!result.ok) return toast(result.message);
      toast('Order placed! Order ID: ' + result.order.id);
      location.hash = '#orders';
    };
  }

  if (page === 'reviews') {
    document.getElementById('review-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      addReview(f.name.value, Number(f.rating.value), f.text.value);
      toast('Thanks for your review!');
      router();
    };
  }

  if (page === 'login') {
    document.getElementById('login-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      const result = login(f.email.value, f.password.value);
      if (!result.ok) return toast(result.message);
      toast('Welcome back, ' + result.user.name + '!');
      location.hash = result.user.role === 'admin' ? '#admin' : '#menu';
    };
  }

  if (page === 'signup') {
    document.getElementById('signup-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      const result = signup(f.name.value, f.email.value, f.password.value);
      if (!result.ok) return toast(result.message);
      toast('Account created! +10 points');
      location.hash = '#menu';
    };
  }

  if (page === 'admin') {
    document.querySelectorAll('[data-status]').forEach(sel => {
      sel.onchange = () => {
        updateOrderStatus(sel.dataset.status, sel.value);
        toast('Status updated to ' + sel.value);
      };
    });
  }
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
// In case DOM is already ready when this script runs
router();