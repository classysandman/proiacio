const Cart = (() => {
  const STORAGE_KEY = 'audiophile_cart';

  function getItems() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCartUI();
  }

  function addItem(product, quantity) {
    const items = getItems();
    const existing = items.find(i => i.slug === product.slug);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        slug: product.slug,
        name: product.shortName || product.name,
        price: product.price,
        image: product.image,
        quantity
      });
    }
    saveItems(items);
  }

  function updateQuantity(slug, quantity) {
    const items = getItems();
    const item = items.find(i => i.slug === slug);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) removeItem(slug);
      else saveItems(items);
    }
  }

  function removeItem(slug) {
    saveItems(getItems().filter(i => i.slug !== slug));
  }

  function clearCart() {
    saveItems([]);
  }

  function getTotal() {
    return getItems().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  function getTotalCount() {
    return getItems().reduce((sum, i) => sum + i.quantity, 0);
  }

  function updateCartUI() {
    const items = getItems();
    const count = getTotalCount();

   
    const badge = document.querySelector('.cart-count');
    if (badge) badge.textContent = count > 0 ? count : '';

    
    const cartItemsEl = document.querySelector('.cart-items');
    const cartTotalEl = document.querySelector('.cart-total span:last-child');
    const cartEmptyEl = document.querySelector('.cart-empty');
    const cartCheckoutBtn = document.querySelector('.cart-checkout-btn');

    if (!cartItemsEl) return;

    if (items.length === 0) {
      cartItemsEl.innerHTML = '';
      if (cartEmptyEl) cartEmptyEl.style.display = 'block';
      if (cartTotalEl) cartTotalEl.textContent = '$ 0';
      if (cartCheckoutBtn) cartCheckoutBtn.style.display = 'none';
      return;
    }

    if (cartEmptyEl) cartEmptyEl.style.display = 'none';
    if (cartCheckoutBtn) cartCheckoutBtn.style.display = 'block';

    cartItemsEl.innerHTML = items.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="name">${item.name}</div>
          <div class="price">$ ${item.price.toLocaleString()}</div>
        </div>
        <div class="qty-control">
          <button onclick="Cart.updateQuantity('${item.slug}', ${item.quantity - 1})">−</button>
          <span>${item.quantity}</span>
          <button onclick="Cart.updateQuantity('${item.slug}', ${item.quantity + 1})">+</button>
        </div>
      </div>
    `).join('');

    if (cartTotalEl) cartTotalEl.textContent = `$ ${getTotal().toLocaleString()}`;
  }

  function init() {
    updateCartUI();

    const cartBtn = document.querySelector('.nav-cart-btn');
    const cartOverlay = document.querySelector('.cart-overlay');
    const removeAllBtn = document.querySelector('.cart-remove-all');

    cartBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      cartOverlay?.classList.toggle('open');
    });

    cartOverlay?.addEventListener('click', (e) => {
      if (e.target === cartOverlay) cartOverlay.classList.remove('open');
    });

    removeAllBtn?.addEventListener('click', () => clearCart());
  }

  return { getItems, addItem, updateQuantity, removeItem, clearCart, getTotal, getTotalCount, init };
})();