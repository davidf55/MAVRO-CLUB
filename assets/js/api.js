/**
 * MARVO API Client
 * Central place for all backend calls — import in every HTML page via:
 *   <script src="../assets/js/api.js"></script>
 */

const API_BASE = window.MARVO_API || 'https://marvo-backend.onrender.com'; // ← change after deploy

const api = {
  // ── Auth helpers ──────────────────────────────────────────
  getToken()  { return localStorage.getItem('marvo_token'); },
  getUser()   { return JSON.parse(localStorage.getItem('marvo_user') || 'null'); },
  isAdmin()   { return this.getUser()?.role === 'admin'; },
  isLoggedIn(){ return !!this.getToken(); },

  logout() {
    localStorage.removeItem('marvo_token');
    localStorage.removeItem('marvo_user');
    window.location.href = '/login.html';
  },

  // ── Core fetch wrapper ────────────────────────────────────
  async request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    const token   = this.getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Server error');
    return data;
  },

  get(path)         { return this.request(path); },
  post(path, body)  { return this.request(path, { method: 'POST',   body: JSON.stringify(body) }); },
  put(path, body)   { return this.request(path, { method: 'PUT',    body: JSON.stringify(body) }); },
  del(path)         { return this.request(path, { method: 'DELETE' }); },

  // ── Auth ──────────────────────────────────────────────────
  async register(name, email, password) {
    const data = await this.post('/api/auth/register', { name, email, password });
    localStorage.setItem('marvo_token', data.token);
    localStorage.setItem('marvo_user',  JSON.stringify(data.user));
    return data;
  },

  async login(email, password) {
    const data = await this.post('/api/auth/login', { email, password });
    localStorage.setItem('marvo_token', data.token);
    localStorage.setItem('marvo_user',  JSON.stringify(data.user));
    return data;
  },

  // ── Events ────────────────────────────────────────────────
  getEvents(params = {}) {
    const q = new URLSearchParams(params).toString();
    return this.get(`/api/events${q ? '?' + q : ''}`);
  },
  getEvent(id)       { return this.get(`/api/events/${id}`); },
  createEvent(data)  { return this.post('/api/events', data); },
  updateEvent(id, d) { return this.put(`/api/events/${id}`, d); },
  deleteEvent(id)    { return this.del(`/api/events/${id}`); },

  // ── Bookings ──────────────────────────────────────────────
  book(event_id, quantity, promo_code) { return this.post('/api/bookings', { event_id, quantity, promo_code }); },
  myBookings()    { return this.get('/api/bookings/my'); },
  allBookings()   { return this.get('/api/bookings'); },
  cancelBooking(id) { return this.del(`/api/bookings/${id}`); },

  // ── Products ──────────────────────────────────────────────
  getProducts(category) { return this.get(`/api/products${category ? '?category=' + category : ''}`); },
  createProduct(d) { return this.post('/api/products', d); },
  updateProduct(id, d) { return this.put(`/api/products/${id}`, d); },
  deleteProduct(id) { return this.del(`/api/products/${id}`); },

  // ── Orders ────────────────────────────────────────────────
  placeOrder(items) { return this.post('/api/orders', { items }); },
  myOrders()        { return this.get('/api/orders/my'); },

  // ── Subscriptions ─────────────────────────────────────────
  getSubscriptions()           { return this.get('/api/subscriptions'); },
  createSubscription(d)        { return this.post('/api/subscriptions', d); },
  deleteSubscription(id)       { return this.del(`/api/subscriptions/${id}`); },

  // ── Teams ─────────────────────────────────────────────────
  getTeams()           { return this.get('/api/teams'); },
  createTeam(d)        { return this.post('/api/teams', d); },
  updateTeam(id, d)    { return this.put(`/api/teams/${id}`, d); },
  deleteTeam(id)       { return this.del(`/api/teams/${id}`); },
  addPlayer(teamId, d) { return this.post(`/api/teams/${teamId}/players`, d); },
  deletePlayer(id)     { return this.del(`/api/players/${id}`); },

  // ── Expenses ──────────────────────────────────────────────
  getExpenses()        { return this.get('/api/expenses'); },
  createExpense(d)     { return this.post('/api/expenses', d); },
  deleteExpense(id)    { return this.del(`/api/expenses/${id}`); },

  // ── Promo ─────────────────────────────────────────────────
  validatePromo(code)  { return this.post('/api/promos/validate', { code }); },
  getPromos()          { return this.get('/api/promos'); },

  // ── Weather (via backend proxy – no key exposure) ─────────
  getWeather(city)     { return this.get(`/api/weather/${encodeURIComponent(city)}`); },

  // ── Admin ─────────────────────────────────────────────────
  adminStats()         { return this.get('/api/admin/stats'); },
  adminUsers()         { return this.get('/api/admin/users'); },
  setUserRole(id, role){ return this.put(`/api/admin/users/${id}/role`, { role }); },
};

// ── Theme helper (shared across pages) ────────────────────────────────────────
function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const body = document.body;
  if (!btn) return;

  const icon = btn.querySelector('i');
  const apply = (dark) => {
    body.classList.toggle('dark-mode', dark);
    if (icon) { icon.className = dark ? 'fas fa-moon' : 'fas fa-sun'; }
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  };

  apply(localStorage.getItem('theme') === 'dark');
  btn.addEventListener('click', () => apply(!body.classList.contains('dark-mode')));
}

// ── Scroll animations (shared) ─────────────────────────────────────────────────
function initScrollAnimations() {
  document.querySelectorAll('section, .complaint-section').forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(50px)';
  });
  const reveal = () => {
    document.querySelectorAll('section, .complaint-section').forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        s.style.opacity = '1';
        s.style.transform = 'translateY(0)';
        s.style.transition = 'all 0.5s ease';
      }
    });
  };
  window.addEventListener('scroll', reveal);
  reveal();
}

// ── Auth guard ─────────────────────────────────────────────────────────────────
function requireLogin(redirectTo = 'login.html') {
  if (!api.isLoggedIn()) { window.location.href = redirectTo; return false; }
  return true;
}
function requireAdmin(redirectTo = 'index.html') {
  if (!api.isAdmin()) { window.location.href = redirectTo; return false; }
  return true;
}

// ── Show toast notification ───────────────────────────────────────────────────
function showToast(message, type = 'success') {
  const t = document.createElement('div');
  t.className = `marvo-toast marvo-toast--${type}`;
  t.textContent = message;
  t.style.cssText = `
    position:fixed;bottom:24px;right:24px;padding:14px 22px;border-radius:10px;
    font-weight:600;font-size:14px;z-index:9999;transition:opacity .4s;
    background:${type === 'success' ? '#22c55e' : '#ef4444'};color:#fff;box-shadow:0 4px 20px rgba(0,0,0,.3);
  `;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, 3000);
}
