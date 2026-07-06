document.addEventListener('DOMContentLoaded', async () => {
  renderNav();
  renderFooter();
  renderCategoryNav();
  Cart.init();

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const detailEl = document.getElementById('product-detail');

  if (!slug) {
    detailEl.innerHTML = `<p class="loading">No product specified.</p>`;
    return;
  }

  detailEl.innerHTML = `<p class="loading">Loading product...</p>`;

  try {
    const res = await fetch(`/api/products/${slug}`);
    if (!res.ok) throw new Error('Product not found');
    const product = await res.json();

    document.title = `Audiophile | ${product.name}`;

    let quantity = 1;

    detailEl.innerHTML = `
      <!-- Main detail -->
      <div class="product-detail">
        <img class="product-main-img" src="${product.image}" alt="${product.name}" />
        <div class="product-info">
          ${product.new ? '<p class="new-product">New Product</p>' : ''}
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <p class="product-price">$ ${product.price.toLocaleString()}</p>
          <div class="add-to-cart">
            <div class="qty-control">
              <button id="qty-dec">−</button>
              <span id="qty-display">1</span>
              <button id="qty-inc">+</button>
            </div>
            <button class="btn btn-primary" id="add-to-cart-btn">Add to Cart</button>
          </div>
        </div>
      </div>

      <!-- Features & In the box -->
      <div class="product-extras">
        <div class="product-features">
          <h3>Features</h3>
          <p>${product.features}</p>
        </div>
        <div class="product-includes">
          <h3>In the Box</h3>
          <ul>
            ${product.includes.map(i => `
              <li>
                <span class="qty">${i.quantity}x</span>
                <span class="item">${i.item}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

      <!-- Gallery -->
      <div class="product-gallery">
        <img src="${product.gallery.first}" alt="Gallery 1" />
        <img src="${product.gallery.second}" alt="Gallery 2" />
        <img src="${product.gallery.third}" alt="Gallery 3" />
      </div>

      <!-- You may also like -->
      <div class="product-others">
        <h3>You May Also Like</h3>
        <div class="others-grid">
          ${product.others.map(o => `
            <div class="other-card">
              <img src="${o.image}" alt="${o.name}" />
              <h5>${o.name}</h5>
              <a href="/product.html?slug=${o.slug}" class="btn btn-primary">See Product</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;


    document.getElementById('qty-dec').addEventListener('click', () => {
      if (quantity > 1) quantity--;
      document.getElementById('qty-display').textContent = quantity;
    });

    document.getElementById('qty-inc').addEventListener('click', () => {
      quantity++;
      document.getElementById('qty-display').textContent = quantity;
    });

    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
      Cart.addItem(product, quantity);
      // open cart
      document.querySelector('.cart-overlay').classList.add('open');
    });

  } catch (err) {
    detailEl.innerHTML = `<p class="loading">Failed to load product.</p>`;
    console.error(err);
  }
});