/* ===== LUXE STORE — main.js ===== */

/* ─── Datetime ─────────────────────────────────── */
function updateDatetime() {
  const el = document.getElementById('datetime-badge');
  if (!el) return;
  const now = new Date();
  const opts = { weekday: 'short', month: 'short', day: 'numeric' };
  const date = now.toLocaleDateString('en-US', opts).toUpperCase();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  el.textContent = date + ' · ' + time;
}
updateDatetime();
setInterval(updateDatetime, 1000);

/* ─── Cart counter ─────────────────────────────── */
let cartCount = parseInt(localStorage.getItem('cartCount') || '0');

function updateCartUI() {
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
}

function addToCart() {
  cartCount++;
  localStorage.setItem('cartCount', cartCount);
  updateCartUI();
  showToast('Item added to cart!');
}

updateCartUI();

/* ─── Toast ────────────────────────────────────── */
function showToast(msg) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.style.cssText = `
      position:fixed; bottom:24px; right:24px; z-index:99999;
      background:#111; color:#C8A96E; padding:14px 22px;
      font-size:.8rem; font-weight:700; letter-spacing:1.5px;
      text-transform:uppercase; border-left:4px solid #C8A96E;
      opacity:0; pointer-events:none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

/* ─── Login Confirmation Popup ─────────────────── */
function showLoginModal(name) {
  const overlay = document.getElementById('login-modal');
  if (!overlay) return;
  const nameEl = document.getElementById('modal-user-name');
  if (nameEl) nameEl.textContent = name;
  overlay.classList.add('show');
}

function closeLoginModal() {
  const overlay = document.getElementById('login-modal');
  if (overlay) {
    overlay.classList.remove('show');
    setTimeout(() => { window.location.href = 'index.html'; }, 150);
  }
}

/* ─── Login Form Submit ─────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* Login form */
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const name = email.split('@')[0];
      const displayName = name.charAt(0).toUpperCase() + name.slice(1);
      showLoginModal(displayName);
    });
  }

  /* Signup form */
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Account created! Please login.');
      setTimeout(() => { window.location.href = 'login.html'; }, 1600);
    });
  }

  /* Close modal on overlay click */
  const loginModal = document.getElementById('login-modal');
  if (loginModal) {
    loginModal.addEventListener('click', function (e) {
      if (e.target === loginModal) closeLoginModal();
    });
  }

  /* Password toggle */
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.previousElementSibling;
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        this.innerHTML = '<i class="bi bi-eye-slash"></i>';
      } else {
        input.type = 'password';
        this.innerHTML = '<i class="bi bi-eye"></i>';
      }
    });
  });

  /* ─── Product Filter Buttons ─────────────── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const cat = this.dataset.filter;
      document.querySelectorAll('.product-item').forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ─── Sort Select ────────────────────────── */
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      showToast('Sorted: ' + this.options[this.selectedIndex].text);
    });
  }

  /* ─── Size Buttons ───────────────────────── */
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ─── Qty Buttons ────────────────────────── */
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  if (qtyInput && qtyMinus && qtyPlus) {
    qtyMinus.addEventListener('click', () => {
      let v = parseInt(qtyInput.value);
      if (v > 1) qtyInput.value = v - 1;
    });
    qtyPlus.addEventListener('click', () => {
      qtyInput.value = parseInt(qtyInput.value) + 1;
    });
  }

  /* ─── Detail Tab Buttons ─────────────────── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content-panel').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      const target = document.getElementById(this.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  /* ─── Thumbnail Image Switch ─────────────── */
  document.querySelectorAll('.zoom-thumb').forEach(thumb => {
    thumb.addEventListener('click', function () {
      document.querySelectorAll('.zoom-thumb').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const mainImg = document.getElementById('main-product-img');
      if (mainImg) mainImg.src = this.src;
      initZoom();
    });
  });

  /* ─── Image Zoom (jQuery + vanilla) ─────── */
  initZoom();

});

/* ─── Image Zoom ────────────────────────────────── */
function initZoom() {
  const container = document.querySelector('.zoom-container');
  const lens = document.querySelector('.zoom-lens');
  const resultImg = document.querySelector('.zoom-result img');
  const resultBox = document.querySelector('.zoom-result');
  if (!container || !lens || !resultBox) return;
  const mainImg = document.getElementById('main-product-img');
  if (!mainImg) return;

  /* Use jQuery for mousemove binding */
  $(container).off('mousemove').on('mousemove', function (e) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const lx = Math.max(0, Math.min(x - lens.offsetWidth / 2, rect.width - lens.offsetWidth));
    const ly = Math.max(0, Math.min(y - lens.offsetHeight / 2, rect.height - lens.offsetHeight));
    lens.style.left = lx + 'px';
    lens.style.top = ly + 'px';
    if (resultImg) {
      const rx = (lx / rect.width) * (resultImg.offsetWidth - resultBox.offsetWidth);
      const ry = (ly / rect.height) * (resultImg.offsetHeight - resultBox.offsetHeight);
      resultImg.style.left = -rx + 'px';
      resultImg.style.top = -ry + 'px';
      resultImg.src = mainImg.src;
    }
  });

  $(container).off('mouseenter').on('mouseenter', function () {
    lens.style.display = 'block';
    resultBox.style.display = 'block';
    if (resultImg) resultImg.src = mainImg.src;
  });

  $(container).off('mouseleave').on('mouseleave', function () {
    lens.style.display = 'none';
    resultBox.style.display = 'none';
  });
}

/* ─── Add to Cart Buttons ───────────────────────── */
document.addEventListener('click', function (e) {
  if (e.target.closest('.add-to-cart-btn')) addToCart();
});
