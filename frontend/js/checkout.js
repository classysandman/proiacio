document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  Cart.init();

  const SHIPPING = 50;


  function renderSummary() {
    const items = Cart.getItems();
    const total = Cart.getTotal();
    const vat = Math.round(total * 0.2);
    const grand = total + SHIPPING;

    document.getElementById('summary-items').innerHTML = items.map(item => `
      <div class="summary-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="summary-item-info">
          <div class="name">${item.name}</div>
          <div class="price">$ ${item.price.toLocaleString()}</div>
        </div>
        <span class="qty">x${item.quantity}</span>
      </div>
    `).join('') || '<p style="color:rgba(0,0,0,0.5)">Your cart is empty.</p>';

    document.getElementById('summary-total').textContent    = `$ ${total.toLocaleString()}`;
    document.getElementById('summary-vat').textContent      = `$ ${vat.toLocaleString()}`;
    document.getElementById('summary-grand').textContent    = `$ ${grand.toLocaleString()}`;
  }

  renderSummary();

  
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const isEmoney = radio.value === 'e-money';
      document.getElementById('emoney-fields').style.display = isEmoney ? 'grid' : 'none';
      document.getElementById('cash-message').style.display  = isEmoney ? 'none' : 'flex';
    });
  });

 
  function validate(id, message) {
    const input = document.getElementById(id);
    const error = input.nextElementSibling;
    if (!input.value.trim()) {
      input.classList.add('error');
      error.textContent = message || 'This field is required';
      return false;
    }
    input.classList.remove('error');
    error.textContent = '';
    return true;
  }

  function validateAll() {
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const checks = [
      validate('name'),
      validate('email', 'Wrong format'),
      validate('phone'),
      validate('address'),
      validate('zip'),
      validate('city'),
      validate('country'),
    ];
    if (payment === 'e-money') {
      checks.push(validate('emoney-number'));
      checks.push(validate('emoney-pin'));
    }
    return checks.every(Boolean);
  }

 
  document.getElementById('place-order-btn').addEventListener('click', async () => {
    if (!validateAll()) return;

    const payment = document.querySelector('input[name="payment"]:checked').value;
    const items = Cart.getItems();
    const total = Cart.getTotal();
    const vat = Math.round(total * 0.2);
    const grand = total + SHIPPING;

    const body = {
      customer: {
        name:          document.getElementById('name').value,
        email:         document.getElementById('email').value,
        phone:         document.getElementById('phone').value,
        address:       document.getElementById('address').value,
        zip:           document.getElementById('zip').value,
        city:          document.getElementById('city').value,
        country:       document.getElementById('country').value,
        paymentMethod: payment,
        emoneyNumber:  document.getElementById('emoney-number')?.value || '',
        emoneyPin:     document.getElementById('emoney-pin')?.value || '',
      },
      items: items.map(i => ({
        name:      i.name,
        price:     i.price,
        quantity:  i.quantity
      })),
      total,
      shipping: SHIPPING,
      vat,
      grandTotal: grand
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!res.ok) throw new Error('Order failed');

    
      const firstItem = items[0];
      document.getElementById('confirm-items').innerHTML = `
        <div class="summary-item">
          <img src="${firstItem.image}" alt="${firstItem.name}" />
          <div class="summary-item-info">
            <div class="name">${firstItem.name}</div>
            <div class="price">$ ${firstItem.price.toLocaleString()}</div>
          </div>
          <span class="qty">x${firstItem.quantity}</span>
        </div>
        ${items.length > 1 ? `<p style="text-align:center;margin-top:1rem;color:rgba(0,0,0,0.5);font-weight:bold;">and ${items.length - 1} other item(s)</p>` : ''}
      `;
      document.getElementById('confirm-grand').textContent = `$ ${grand.toLocaleString()}`;
      document.getElementById('confirm-overlay').style.display = 'flex';

      Cart.clearCart();

    } catch (err) {
      alert('Something went wrong. Please try again.');
      console.error(err);
    }
  });
});