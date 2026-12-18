const SUPABASE_URL = window.RAIDAN_SUPABASE_URL;
const SUPABASE_ANON_KEY = window.RAIDAN_SUPABASE_ANON_KEY;

const isConfigured =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes('YOUR_SUPABASE') &&
  !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE');

const supabaseClient = isConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

let adminProducts = [];

function showStatus(message, isError = false) {
  const banner = document.getElementById('status-banner');
  if (!banner) return;
  banner.textContent = message;
  banner.className = `mb-6 p-3.5 rounded-2xl text-sm font-semibold ${
    isError
      ? 'bg-red-50 border border-red-200 text-red-800'
      : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
  }`;
  banner.classList.remove('hidden');
  setTimeout(() => banner.classList.add('hidden'), 4500);
}

function setAuthUI(isLoggedIn) {
  document.getElementById('login-section')?.classList.toggle('hidden', isLoggedIn);
  document.getElementById('dashboard-section')?.classList.toggle('hidden', !isLoggedIn);
  document.getElementById('logout-btn')?.classList.toggle('hidden', !isLoggedIn);
}

async function loadProducts() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    showStatus(`Failed to load products: ${error.message}`, true);
    return;
  }

  adminProducts = data || [];
  renderAdminProducts();
}

function renderAdminProducts() {
  const listEl = document.getElementById('admin-products-list');
  if (!listEl) return;

  if (adminProducts.length === 0) {
    listEl.innerHTML = `
      <div class="col-span-full bg-white rounded-3xl border border-stone-200 p-10 text-center space-y-2">
        <p class="font-serif font-bold text-lg text-stone-800">No products yet</p>
        <p class="text-sm text-stone-500">Click "+ Add Product" to create your first pickle.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = adminProducts
    .map(
      (p) => `
      <div class="bg-white rounded-2xl border border-stone-200 p-4 flex items-center gap-4 shadow-sm">
        <img src="${p.image_url}" alt="${p.name}" class="w-20 h-20 rounded-xl object-contain bg-cream border border-stone-100 shrink-0 p-1">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <h3 class="font-serif font-extrabold text-base text-stone-900 truncate">${p.name}</h3>
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-cream-dark text-stone-700">${p.category}</span>
          </div>
          <p class="text-xs text-stone-500 line-clamp-1 mt-0.5">${p.description}</p>
          <p class="text-sm font-bold text-crimson mt-1.5">500g: ₹${p.price_500g} • 1kg: ₹${p.price_1kg}</p>
        </div>
        <div class="flex flex-col gap-2 shrink-0">
          <button type="button" data-edit-id="${p.id}" class="px-3.5 py-1.5 rounded-full border border-stone-300 text-xs font-bold text-stone-800 hover:bg-cream transition">Edit</button>
          <button type="button" data-delete-id="${p.id}" class="px-3.5 py-1.5 rounded-full border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50 transition">Delete</button>
        </div>
      </div>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-edit-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = adminProducts.find((item) => item.id === btn.dataset.editId);
      if (prod) openProductModal(prod);
    });
  });

  listEl.querySelectorAll('[data-delete-id]').forEach((btn) => {
    btn.addEventListener('click', () => deleteProduct(btn.dataset.deleteId));
  });
}

function openProductModal(product = null) {
  document.getElementById('modal-title').textContent = product ? 'Edit Product' : 'Add Product';
  document.getElementById('prod-id').value = product ? product.id : '';
  document.getElementById('prod-name').value = product ? product.name : '';
  document.getElementById('prod-desc').value = product ? product.description : '';
  document.getElementById('prod-price-500').value = product ? product.price_500g : '';
  document.getElementById('prod-price-1kg').value = product ? product.price_1kg : '';
  document.getElementById('prod-category').value = product ? product.category : 'seafood';
  document.getElementById('prod-rating').value = product ? product.rating : '5.0';
  document.getElementById('prod-order').value = product ? product.sort_order : adminProducts.length + 1;
  document.getElementById('prod-image-url').value = product ? product.image_url : '';
  document.getElementById('prod-image-file').value = '';
  document.getElementById('prod-img-preview').src = product ? product.image_url : 'images/logo.png';

  const modal = document.getElementById('product-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function uploadImageIfSelected() {
  const fileInput = document.getElementById('prod-image-file');
  const file = fileInput?.files?.[0];
  if (!file) return null;

  const ext = file.name.split('.').pop() || 'png';
  const fileName = `pickle-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

  const { error: uploadError } = await supabaseClient.storage
    .from('product-images')
    .upload(fileName, file, { upsert: true });

  if (uploadError) {
    throw new Error(`Image upload failed: ${uploadError.message}`);
  }

  const { data } = supabaseClient.storage.from('product-images').getPublicUrl(fileName);
  return data.publicUrl;
}

async function saveProduct(e) {
  e.preventDefault();
  if (!supabaseClient) return;

  const saveBtn = document.getElementById('save-product-btn');
  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';

  try {
    const uploadedUrl = await uploadImageIfSelected();
    const fallbackUrl = document.getElementById('prod-image-url').value.trim();
    const imageUrl = uploadedUrl || fallbackUrl;

    if (!imageUrl) {
      throw new Error('Please upload an image or provide an image URL.');
    }

    const id = document.getElementById('prod-id').value;
    const payload = {
      name: document.getElementById('prod-name').value.trim(),
      description: document.getElementById('prod-desc').value.trim(),
      price_500g: parseInt(document.getElementById('prod-price-500').value, 10),
      price_1kg: parseInt(document.getElementById('prod-price-1kg').value, 10),
      category: document.getElementById('prod-category').value,
      rating: document.getElementById('prod-rating').value.trim() || '5.0',
      sort_order: parseInt(document.getElementById('prod-order').value, 10) || 0,
      image_url: imageUrl,
      weight: '500g / 1kg'
    };

    const { error } = id
      ? await supabaseClient.from('products').update(payload).eq('id', id)
      : await supabaseClient.from('products').insert([payload]);

    if (error) throw new Error(error.message);

    closeProductModal();
    showStatus(id ? 'Product updated successfully.' : 'Product added successfully.');
    await loadProducts();
  } catch (err) {
    showStatus(err.message, true);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Save Product';
  }
}

async function deleteProduct(id) {
  if (!supabaseClient) return;
  if (!confirm('Are you sure you want to delete this product?')) return;

  const { error } = await supabaseClient.from('products').delete().eq('id', id);
  if (error) {
    showStatus(`Delete failed: ${error.message}`, true);
    return;
  }

  showStatus('Product deleted.');
  await loadProducts();
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!isConfigured) {
    document.getElementById('config-warning')?.classList.remove('hidden');
    return;
  }

  const { data: { session } } = await supabaseClient.auth.getSession();
  setAuthUI(Boolean(session));
  if (session) await loadProducts();

  document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const btn = document.getElementById('login-submit-btn');
    btn.disabled = true;
    btn.textContent = 'Signing in...';

    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    btn.disabled = false;
    btn.textContent = 'Sign In';

    if (error) {
      showStatus(error.message, true);
      return;
    }

    setAuthUI(true);
    await loadProducts();
  });

  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    await supabaseClient.auth.signOut();
    setAuthUI(false);
  });

  document.getElementById('add-product-btn')?.addEventListener('click', () => openProductModal(null));
  document.getElementById('close-product-modal')?.addEventListener('click', closeProductModal);
  document.getElementById('cancel-product-modal')?.addEventListener('click', closeProductModal);
  document.getElementById('product-form')?.addEventListener('submit', saveProduct);

  document.getElementById('prod-image-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      document.getElementById('prod-img-preview').src = URL.createObjectURL(file);
    }
  });

  document.getElementById('prod-image-url')?.addEventListener('input', (e) => {
    if (e.target.value.trim()) {
      document.getElementById('prod-img-preview').src = e.target.value.trim();
    }
  });
});
