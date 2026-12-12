/* =========================================================
   Nisa Perde - main.js
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- بيانات المنتجات (عدّلها بسهولة من هنا) ---------- */
  const products = [
    { id: 1, name: 'ستارة نيسا بيج مطرزة',   price: 1450, old: null, img: 'prod-1.jpg',    badge: 'الأكثر مبيعاً', type: 'gold' },
    { id: 2, name: 'ستارة مودرن رمادي',       price: 1250, old: null, img: 'prod-2.jpg',    badge: 'جديد',          type: 'gold' },
    { id: 3, name: 'ستارة تول مطرزة بالذهبي', price: 1120, old: 1400, img: 'prod-3.jpg',    badge: '-20%',          type: 'sale' },
    { id: 4, name: 'طقم ستائر كحلي فاخر',     price: 1890, old: null, img: 'prod-4.jpg',    badge: 'الأكثر مبيعاً', type: 'gold' },
    { id: 5, name: 'ستارة كلاسيك ذهبية',      price: 1590, old: null, img: 'cat-classic.jpg', badge: 'جديد',        type: 'gold' }
  ];

  const fmt = n => n.toLocaleString('tr-TR') + ' ₺';
  const grid = document.getElementById('productsGrid');

  grid.innerHTML = products.map(p => `
    <article class="product" data-id="${p.id}">
      <div class="p-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="badge ${p.type === 'sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
      </div>
      <div class="p-body">
        <h3>${p.name}</h3>
        <div class="p-price"><strong>${fmt(p.price)}</strong>${p.old ? `<del>${fmt(p.old)}</del>` : ''}</div>
        <button class="add-cart"><i class="fa-solid fa-cart-plus"></i> أضف للسلة</button>
      </div>
    </article>`).join('');

  /* ---------- Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  /* ---------- السلة ---------- */
  const cartCount = document.getElementById('cartCount');
  let cart = 0;
  try { cart = parseInt(localStorage.getItem('nisa_cart') || '0', 10) || 0; } catch (e) {}
  cartCount.textContent = cart;

  grid.addEventListener('click', e => {
    const addBtn = e.target.closest('.add-cart');
    if (addBtn) {
      const name = addBtn.closest('.product').querySelector('h3').textContent;
      cart++;
      cartCount.textContent = cart;
      cartCount.classList.add('bump');
      setTimeout(() => cartCount.classList.remove('bump'), 200);
      try { localStorage.setItem('nisa_cart', cart); } catch (e) {}
      showToast(`تمت إضافة "${name}" إلى السلة`);
    }
  });

  /* ---------- السلايدر ---------- */
  const slides = document.querySelectorAll('.slide');
  let current = 0, timer;
  const goTo = i => {
    slides[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
  };
  const autoplay = () => { clearInterval(timer); timer = setInterval(() => goTo(current + 1), 6000); };
  document.getElementById('nextSlide').addEventListener('click', () => { goTo(current + 1); autoplay(); });
  document.getElementById('prevSlide').addEventListener('click', () => { goTo(current - 1); autoplay(); });
  autoplay();

  // سحب باللمس على الجوال
  const slider = document.getElementById('slides');
  let startX = 0;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { goTo(dx > 0 ? current + 1 : current - 1); autoplay(); }
  });

  /* ---------- البحث ---------- */
  document.getElementById('searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();
    if (!q) return;
    let found = 0;
    document.querySelectorAll('.product').forEach(card => {
      const match = card.querySelector('h3').textContent.includes(q);
      card.style.display = match ? '' : 'none';
      if (match) found++;
    });
    if (!found) {
      document.querySelectorAll('.product').forEach(c => c.style.display = '');
      showToast('لا توجد نتائج مطابقة لبحثك');
    } else {
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    if (!e.target.value) document.querySelectorAll('.product').forEach(c => c.style.display = '');
  });

  /* ---------- قائمة الجوال ---------- */
  const nav = document.getElementById('mainNav');
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);
  const closeNav = () => { nav.classList.remove('open'); overlay.classList.remove('show'); };
  document.getElementById('menuToggle').addEventListener('click', () => {
    nav.classList.add('open'); overlay.classList.add('show');
  });
  overlay.addEventListener('click', closeNav);
  nav.querySelectorAll('.has-drop > a').forEach(a => {
    a.addEventListener('click', e => {
      if (window.innerWidth <= 992) { e.preventDefault(); a.parentElement.classList.toggle('open'); }
    });
  });

  /* ---------- السنة ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
});
