// ── CART STATE ──
let cartOpen = false;
let cartItems = [
  { name: 'Artisan Leather Bag', price: 4299, emoji: '👜' },
  { name: 'Amber Soy Candle Set', price: 899, emoji: '🕯️' }
];

// ── TOGGLE CART SIDEBAR ──
function toggleCart() {
  cartOpen = !cartOpen;
  document.getElementById('cart-sidebar').classList.toggle('open', cartOpen);
  document.getElementById('cart-overlay').classList.toggle('open', cartOpen);
}

// ── ADD ITEM TO CART ──
function addToCart(name, priceStr) {
  const price = parseInt(priceStr.replace(/[^\d]/g, ''));
  cartItems.push({ name, price, emoji: '🛍️' });
  updateCart();
  toggleCart();
}

// ── UPDATE CART UI ──
function updateCart() {
  // Update badge count
  document.getElementById('cart-count').textContent = cartItems.length;

  // Update total price
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cart-total-price').textContent =
    '₹' + total.toLocaleString('en-IN');

  // Re-render cart items
  document.getElementById('cart-items').innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
      </div>
    </div>
  `).join('');
}

// ── SCROLL ANIMATION OBSERVER ──
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card, .cat-card, .feature-item').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
});