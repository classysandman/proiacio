function renderNav() {
  const nav = document.querySelector('#main-nav');
  if (!nav) return;
  nav.innerHTML = `
    <div class="container">
      <div class="nav-inner">
        <a href="/index.html" class="nav-logo">audiophile</a>
        <ul class="nav-links">
          <li><a href="/index.html">Home</a></li>
          <li><a href="/category.html?category=headphones">Headphones</a></li>
          <li><a href="/category.html?category=speakers">Speakers</a></li>
          <li><a href="/category.html?category=earphones">Earphones</a></li>
        </ul>
        <button class="nav-cart-btn" aria-label="Open cart">
          <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.02 15.468c.9 0 1.628.729 1.628 1.628 0 .9-.729 1.629-1.629 1.629-.9 0-1.628-.729-1.628-1.629 0-.9.729-1.628 1.628-1.628zm9.769 0c.9 0 1.628.729 1.628 1.628 0 .9-.729 1.629-1.628 1.629-.9 0-1.629-.729-1.629-1.629 0-.9.729-1.628 1.629-1.628zM.89 1.332H0V0h1.689l.325 1.332h19.444l-2.537 9.506H7.216L5.62 3.993 5.295 2.66l-.325-1.328H.889zm5.993 8.84l1.271-4.512 1.271 4.512H6.883zm3.385 0h4.523l1.271-4.512-5.794 4.512z" fill="#fff"/>
          </svg>
          <span class="cart-count"></span>
        </button>
      </div>
    </div>

    <!-- Cart overlay -->
    <div class="cart-overlay">
      <div class="cart-modal">
        <div class="cart-modal-header">
          <h6>Cart (<span class="cart-count-text">0</span>)</h6>
          <button class="cart-remove-all">Remove all</button>
        </div>
        <div class="cart-items"></div>
        <p class="cart-empty">Your cart is empty.</p>
        <div class="cart-total">
          <span>Total</span>
          <span>$ 0</span>
        </div>
        <a href="/checkout.html" class="btn btn-primary cart-checkout-btn" style="width:100%;text-align:center;display:none;">Checkout</a>
      </div>
    </div>
  `;
}

function renderFooter() {
  const footer = document.querySelector('#main-footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="container">
      <div class="footer-inner">
        <div class="footer-bar"></div>
        <div class="footer-top">
          <a href="/index.html" class="nav-logo">audiophile</a>
          <ul class="footer-links">
            <li><a href="/index.html">Home</a></li>
            <li><a href="/category.html?category=headphones">Headphones</a></li>
            <li><a href="/category.html?category=speakers">Speakers</a></li>
            <li><a href="/category.html?category=earphones">Earphones</a></li>
          </ul>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio.</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook"><img src="/assets/shared/desktop/icon-facebook.svg" alt="Facebook" /></a>
            <a href="#" aria-label="Twitter"><img src="/assets/shared/desktop/icon-twitter.svg" alt="Twitter" /></a>
            <a href="#" aria-label="Instagram"><img src="/assets/shared/desktop/icon-instagram.svg" alt="Instagram" /></a>
          </div>
        </div>
        <p class="footer-copy" style="color:rgba(255,255,255,0.25)">Copyright 2024. All Rights Reserved</p>
      </div>
    </div>
  `;
}

function renderCategoryNav() {
  const el = document.querySelector('#category-nav');
  if (!el) return;
  el.innerHTML = `
    <section class="category-nav">
      <div class="container">
        <div class="category-card">
          <img src="/assets/shared/desktop/image-category-thumbnail-headphones.png" alt="Headphones" />
          <h6>Headphones</h6>
          <a href="/category.html?category=headphones" class="btn">Shop</a>
        </div>
        <div class="category-card">
          <img src="/assets/shared/desktop/image-category-thumbnail-speakers.png" alt="Speakers" />
          <h6>Speakers</h6>
          <a href="/category.html?category=speakers" class="btn">Shop</a>
        </div>
        <div class="category-card">
          <img src="/assets/shared/desktop/image-category-thumbnail-earphones.png" alt="Earphones" />
          <h6>Earphones</h6>
          <a href="/category.html?category=earphones" class="btn">Shop</a>
        </div>
      </div>
    </section>
  `;
}