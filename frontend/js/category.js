document.addEventListener('DOMContentLoaded', async () => {
  renderNav();
  renderFooter();
  renderCategoryNav();
  Cart.init();

  const params = new URLSearchParams(window.location.search);
  const category = params.get('category') || 'headphones';

  // update page title
  const titleEl = document.getElementById('category-title');
  titleEl.textContent = category.charAt(0).toUpperCase() + category.slice(1);
  document.title = `Audiophile | ${titleEl.textContent}`;

  const listEl = document.getElementById('products-list');
  listEl.innerHTML = `<p class="loading">Loading products...</p>`;

  try {
    const res = await fetch(`/api/products?category=${category}`);
    const products = await res.json();

    if (products.length === 0) {
      listEl.innerHTML = `<p class="loading">No products found.</p>`;
      return;
    }

    listEl.innerHTML = products.map((product, index) => `
      <div class="product-row ${index % 2 !== 0 ? 'reverse' : ''}">
        <img src="${product.image}" alt="${product.name}" />
        <div class="product-row-text">
          ${product.new ? '<p class="new-product">New Product</p>' : ''}
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <a href="/product.html?slug=${product.slug}" class="btn btn-primary">See Product</a>
        </div>
      </div>
    `).join('');

  } catch (err) {
    listEl.innerHTML = `<p class="loading">Failed to load products.</p>`;
    console.error(err);
  }
});