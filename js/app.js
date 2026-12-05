const WHATSAPP_PHONE = '919037432044';

const CATEGORIES = [
  { id: 'all', label: 'All Pickles' },
  { id: 'seafood', label: 'Seafood' },
  { id: 'meat', label: 'Meat Cuts' }
];

const PRODUCTS_PAIRINGS = [
  {
    id: 'p-1',
    name: 'Raidan Fish (Tuna) Pickle',
    weight: '500g / 1kg',
    rating: '5.0',
    desc: 'Authentic Kerala tuna fish pickle slow-cooked in cold-pressed gingelly oil & hand-ground Malabar spices.',
    price500g: 500,
    price1kg: 1000,
    image: 'images/Raidan Fish Tuna Pickle Poster.png',
    category: 'seafood'
  },
  {
    id: 'p-2',
    name: 'Raidan Dried Fish Pickle',
    weight: '500g / 1kg',
    rating: '5.0',
    desc: 'Traditional Kerala dried fish pickle prepared with roasted spices, garlic, curry leaves & pure sesame oil.',
    price500g: 600,
    price1kg: 1100,
    image: 'images/Raidan Dried Fish Pickle Jar Display.png',
    category: 'seafood'
  },
  {
    id: 'p-3',
    name: 'Raidan Beef Pickle',
    weight: '500g / 1kg',
    rating: '5.0',
    desc: 'Tender slow-roasted beef cuts tossed with Tellicherry black pepper, garlic & caramelized shallots.',
    price500g: 500,
    price1kg: 1000,
    image: 'images/Raidan Beef Pickle Showcase.png',
    category: 'meat'
  },
  {
    id: 'p-4',
    name: 'Raidan Chicken Pickle',
    weight: '500g / 1kg',
    rating: '5.0',
    desc: 'Boneless country chicken cuts slow-braised with curry leaves, crushed garlic & fiery red masala.',
    price500g: 500,
    price1kg: 1000,
    image: 'images/Raidan Chicken Pickle Product Showcase.png',
    category: 'meat'
  }
];

const PRODUCTS_LIMITED = [];

const ALL_PRODUCTS = [...PRODUCTS_PAIRINGS, ...PRODUCTS_LIMITED];

let selectedCategory = 'all';
let activeModalProduct = ALL_PRODUCTS[0];
let activeModalWeight = '500g';

let cart = (() => {
  try {
    const saved = localStorage.getItem('raidan_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
})();

function saveCart() {
  try {
    localStorage.setItem('raidan_cart', JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }
}

function getUnitPrice(product, weight) {
  return weight === '1kg' ? product.price1kg : product.price500g;
}

function renderCategories() {
  const container = document.getElementById('category-filters');
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const isActive = cat.id === selectedCategory;
    return `
      <button
        type="button"
        data-category="${cat.id}"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
          isActive
            ? 'bg-forest text-white shadow-sm'
            : 'bg-cream text-stone-700 hover:bg-cream-dark border border-stone-200'
        }"
      >
        ${cat.label}
      </button>
    `;
  }).join('');

  container.querySelectorAll('button[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.category;
      renderCategories();
      renderProductsGrid('pairings-grid', PRODUCTS_PAIRINGS, true);
    });
  });
}

function createProductCard(product) {
  return `
    <article class="group bg-cream rounded-3xl overflow-hidden border border-stone-200/80 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md">
      <div>
        <div class="relative h-64 overflow-hidden bg-white p-2 flex items-center justify-center">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]">
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cream/95 text-stone-900 text-xs font-extrabold shadow-sm border border-stone-200/70">
            ★ ${product.rating}
          </span>
        </div>
        <div class="p-5 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-serif font-extrabold text-xl text-stone-900 leading-snug">${product.name}</h3>
            <span class="text-xs font-bold text-stone-500 shrink-0 mt-1">${product.weight}</span>
          </div>
          <p class="text-sm text-stone-600 leading-relaxed line-clamp-2">${product.desc}</p>
        </div>
      </div>

      <div class="px-5 pb-5 pt-2 flex items-center justify-between">
        <div>
          <span class="font-serif font-extrabold text-xl text-stone-900">₹${product.price500g}</span>
          <span class="text-xs text-stone-500 ml-1">/ 500g</span>
        </div>
        <button
          type="button"
          data-quick-order="${product.id}"
          class="px-4 py-2 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold transition active:scale-95"
        >
          Order Jar
        </button>
      </div>
    </article>
  `;
}

function renderProductsGrid(containerId, list, filterable = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const items = filterable && selectedCategory !== 'all'
    ? list.filter((p) => p.category === selectedCategory)
    : list;

  container.innerHTML = items.map(createProductCard).join('');
  bindQuickOrderButtons(container);
}

function bindQuickOrderButtons(root = document) {
  root.querySelectorAll('[data-quick-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-quick-order');
      const product = ALL_PRODUCTS.find((p) => p.id === id) || ALL_PRODUCTS[0];
      openQuickOrderModal(product);
    });
  });
}

function openQuickOrderModal(product) {
  activeModalProduct = product;
  activeModalWeight = '500g';

  document.getElementById('modal-product-img').src = product.image;
  document.getElementById('modal-product-img').alt = product.name;
  document.getElementById('modal-product-name').textContent = product.name;
  document.getElementById('modal-product-desc').textContent = product.desc;

  updateModalWeightUI();

  const modal = document.getElementById('quick-order-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeQuickOrderModal() {
  const modal = document.getElementById('quick-order-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function updateModalWeightUI() {
  const priceEl = document.getElementById('modal-product-price');
  priceEl.textContent = `₹${getUnitPrice(activeModalProduct, activeModalWeight)}`;

  document.querySelectorAll('.weight-option').forEach((btn) => {
    const isSelected = btn.dataset.weight === activeModalWeight;
    btn.className = `weight-option py-2.5 px-4 rounded-xl border-2 text-sm font-bold transition ${
      isSelected
        ? 'border-crimson bg-crimson/5 text-crimson'
        : 'border-stone-200 text-stone-700 hover:border-crimson'
    }`;
  });
}

function addToCart(product, weight = '500g') {
  const unitPrice = getUnitPrice(product, weight);
  const itemId = `${product.id}-${weight}`;
  const existing = cart.find((item) => item.id === itemId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: itemId, product, weight, quantity: 1, unitPrice });
  }

  saveCart();
  renderCart();
  openCartDrawer();
}

function updateCartQuantity(itemId, delta) {
  cart = cart
    .map((item) => (item.id === itemId ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
  saveCart();
  renderCart();
}

function renderCart() {
  const badge = document.getElementById('cart-count-badge');
  const container = document.getElementById('cart-items-container');
  const totalEl = document.getElementById('cart-total-price');
  const waBtn = document.getElementById('whatsapp-checkout-btn');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  if (badge) badge.textContent = totalItems;
  if (totalEl) totalEl.textContent = `₹${totalPrice}`;

  if (container) {
    if (cart.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 space-y-3">
          <p class="font-serif font-bold text-lg text-stone-800">Your cart is empty</p>
          <p class="text-sm text-stone-500">Add a jar of homemade Kerala pickle to get started.</p>
        </div>
      `;
    } else {
      container.innerHTML = cart.map((item) => `
        <div class="flex items-center gap-4 p-3 rounded-2xl bg-cream border border-stone-200/80">
          <img src="${item.product.image}" alt="${item.product.name}" class="w-16 h-16 rounded-xl object-cover shrink-0">
          <div class="flex-1 min-w-0">
            <h4 class="font-serif font-bold text-stone-900 truncate">${item.product.name}</h4>
            <p class="text-xs text-stone-500">${item.weight} • ₹${item.unitPrice}</p>
            <div class="flex items-center gap-2 mt-2">
              <button type="button" data-qty-minus="${item.id}" class="w-7 h-7 rounded-full border border-stone-300 bg-white text-stone-800 font-bold text-sm hover:bg-stone-100">-</button>
              <span class="text-sm font-bold w-5 text-center">${item.quantity}</span>
              <button type="button" data-qty-plus="${item.id}" class="w-7 h-7 rounded-full border border-stone-300 bg-white text-stone-800 font-bold text-sm hover:bg-stone-100">+</button>
            </div>
          </div>
          <span class="font-serif font-bold text-stone-900">₹${item.unitPrice * item.quantity}</span>
        </div>
      `).join('');

      container.querySelectorAll('[data-qty-minus]').forEach((btn) => {
        btn.addEventListener('click', () => updateCartQuantity(btn.dataset.qtyMinus, -1));
      });
      container.querySelectorAll('[data-qty-plus]').forEach((btn) => {
        btn.addEventListener('click', () => updateCartQuantity(btn.dataset.qtyPlus, 1));
      });
    }
  }

  if (waBtn) {
    if (cart.length === 0) {
      waBtn.href = `https://wa.me/${WHATSAPP_PHONE}`;
    } else {
      const lines = cart.map(
        (item, idx) => `${idx + 1}. *${item.product.name}* (${item.weight}) x ${item.quantity} = ₹${item.unitPrice * item.quantity}`
      );
      const msg = `Hi Raidan Pickles! I would like to order:\n\n${lines.join('\n')}\n\nTotal Amount: ₹${totalPrice} (Shipping Charge Extra)\nTotal Items: ${totalItems}`;
      waBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    }
  }
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.remove('hidden');
  drawer.classList.add('flex');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.add('hidden');
  drawer.classList.remove('flex');
}

function startCountdown() {
  let secondsLeft = 4 * 3600 + 32 * 60 + 18;
  const hEl = document.getElementById('timer-hours');
  const mEl = document.getElementById('timer-mins');
  const sEl = document.getElementById('timer-secs');
  if (!hEl || !mEl || !sEl) return;

  setInterval(() => {
    secondsLeft = secondsLeft > 0 ? secondsLeft - 1 : 4 * 3600;
    const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
    const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
    const s = String(secondsLeft % 60).padStart(2, '0');
    hEl.textContent = h;
    mEl.textContent = m;
    sEl.textContent = s;
  }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProductsGrid('pairings-grid', PRODUCTS_PAIRINGS, false);
  renderProductsGrid('limited-grid', PRODUCTS_LIMITED, false);
  bindQuickOrderButtons(document);
  renderCart();
  startCountdown();

  document.getElementById('header-bag-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('footer-bag-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('header-order-btn')?.addEventListener('click', () => openQuickOrderModal(ALL_PRODUCTS[0]));
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('close-modal-btn')?.addEventListener('click', closeQuickOrderModal);

  document.querySelectorAll('.weight-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeModalWeight = btn.dataset.weight;
      updateModalWeightUI();
    });
  });

  document.getElementById('modal-add-to-bag')?.addEventListener('click', () => {
    addToCart(activeModalProduct, activeModalWeight);
    closeQuickOrderModal();
  });

  document.getElementById('quick-order-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'quick-order-modal') closeQuickOrderModal();
  });

  document.getElementById('cart-drawer')?.addEventListener('click', (e) => {
    if (e.target.id === 'cart-drawer') closeCartDrawer();
  });
});
