const CART_KEY = 'potatodrop_cart_v1';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartUI();
}

function addToCart(item) {
  const cart = getCart();
  cart.push({ ...item, uid: Date.now() + Math.random() });
  saveCart(cart);
  showToast(`Додано в кошик: ${item.name}`);
}

function removeFromCart(uid) {
  const cart = getCart().filter(i => i.uid !== uid);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function formatPrice(num) {
  return num.toLocaleString('uk-UA') + ' ₴';
}

function showToast(text) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderSharedLayout() {
  const path = window.location.pathname.split('/').pop() || 'index.html';

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand">
          <div class="brand-logo">${POTATO_LOGO_SVG}</div>
          <div>
            <div class="brand-title">Potato<span>Drop</span></div>
            <div class="brand-sub">DROP YOUR POTATO PC</div>
          </div>
        </a>

        <nav class="nav-links">
          <a href="index.html" class="nav-link ${path === 'index.html' || path === '' ? 'active' : ''}">Головна</a>
          <a href="catalog.html" class="nav-link ${path === 'catalog.html' ? 'active' : ''}">Готові збірки</a>
          <a href="configurator.html" class="nav-link ${path === 'configurator.html' ? 'active' : ''}">3D Конфігуратор</a>
          <a href="about.html" class="nav-link ${path === 'about.html' ? 'active' : ''}">Про нас</a>
        </nav>

        <button class="cart-btn" id="open-cart-btn">
          <span>Кошик</span>
          <span class="cart-badge" id="cart-count">0</span>
        </button>
      </div>
    `;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-inner">
        <div><strong>PotatoDrop</strong> © 2026 — Кастомні ПК та апгрейд без компромісів.</div>
        <div class="font-mono">Київ • Доставка Новою Поштою у бронебоксі</div>
      </div>
    `;
  }

  if (!document.getElementById('cart-drawer')) {
    const drawerHtml = document.createElement('div');
    drawerHtml.id = 'cart-drawer';
    drawerHtml.className = 'drawer-backdrop';
    drawerHtml.innerHTML = `
      <div class="drawer">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3>Твій кошик</h3>
          <button class="btn btn-secondary btn-sm" id="close-cart-btn">Закрити</button>
        </div>
        <div class="drawer-items" id="cart-items-list"></div>
        <div style="border-top:1px solid var(--border); padding-top:16px;">
          <div style="display:flex; justify-content:space-between; margin-bottom:14px;">
            <span style="color:var(--muted);">Разом до сплати:</span>
            <strong class="price" id="cart-total-price">0 ₴</strong>
          </div>
          <button class="btn btn-primary" style="width:100%;" id="checkout-order-btn">Оформити замовлення</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawerHtml);

    document.getElementById('open-cart-btn')?.addEventListener('click', () => {
      drawerHtml.classList.add('open');
    });
    document.getElementById('close-cart-btn')?.addEventListener('click', () => {
      drawerHtml.classList.remove('open');
    });
    drawerHtml.addEventListener('click', (e) => {
      if (e.target === drawerHtml) drawerHtml.classList.remove('open');
    });
    document.getElementById('checkout-order-btn')?.addEventListener('click', () => {
      const cart = getCart();
      if (!cart.length) return showToast('Кошик порожній');
      clearCart();
      drawerHtml.classList.remove('open');
      showToast('Замовлення прийнято! Менеджер звʼяжеться за 5 хв.');
    });
  }

  renderCartUI();
}

function renderCartUI() {
  const cart = getCart();
  const countEl = document.getElementById('cart-count');
  const listEl = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total-price');

  if (countEl) countEl.textContent = cart.length;
  if (!listEl || !totalEl) return;

  if (!cart.length) {
    listEl.innerHTML = `<p style="color:var(--muted); text-align:center; margin-top:40px;">Поки порожньо. Обери збірку або створи свою в 3D!</p>`;
    totalEl.textContent = '0 ₴';
    return;
  }

  let total = 0;
  listEl.innerHTML = cart.map(item => {
    total += item.price;
    return `
      <div class="cart-item">
        <div>
          <div style="font-weight:700; font-size:0.92rem;">${item.name}</div>
          <div style="font-size:0.78rem; color:var(--muted);">${item.details || ''}</div>
          <div class="font-mono" style="color:var(--accent); font-size:0.85rem; margin-top:4px;">${formatPrice(item.price)}</div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="removeFromCart(${item.uid})">✕</button>
      </div>
    `;
  }).join('');

  totalEl.textContent = formatPrice(total);
}

document.addEventListener('DOMContentLoaded', renderSharedLayout);
