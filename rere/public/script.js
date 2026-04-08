/* ═══════════════════════════════════════════════
   DJALOE COFFEE ROASTERY — script.js
   ═══════════════════════════════════════════════ */

/* ─── Data ─── */
let products = [];

async function fetchProducts() {
  const res = await fetch('/api/products');
  products = await res.json();
  renderProducts();
}

document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();
  renderTestimonials();
  setYear();
});

const testimonials = [
  {
    id: "1",
    name: "Budi Santoso",
    location: "Bintaro, Tansel",
    rating: 5,
    review: "Kopi Gayo-nya luar biasa! Body-nya tebal, aromanya mantap. Sudah langganan sejak 2020 dan nggak pernah kecewa. Roasting-nya konsisten dan selalu fresh.",
    date: "2 minggu lalu",
    initial: "B",
  },
  {
    id: "2",
    name: "Hendra Wijaya",
    location: "Serpong, Tansel",
    rating: 5,
    review: "Beli Flores Bajawa untuk pour over di rumah. Aromanya floral banget, acidity-nya pas. Kedai kopi langganan saya selalu stok Djaloe. Highly recommended!",
    date: "1 bulan lalu",
    initial: "H",
  },
  {
    id: "3",
    name: "Siti Rahayu",
    location: "Pondok Aren, Tansel",
    rating: 5,
    review: "Pesen Toraja Sapan, langsung jatuh cinta. Notes dark berry-nya unik banget. Packaging rapi, pengiriman cepat. Djaloe Coffee memang beda kualitasnya!",
    date: "3 minggu lalu",
    initial: "S",
  },
  {
    id: "4",
    name: "Agus Purnomo",
    location: "Ciputat, Tansel",
    rating: 5,
    review: "Sudah coba Bali Kintamani dan Java Preanger. Keduanya top. Citrus-nya segar, proses light roast-nya sempurna. Tim Djaloe juga responsif dan informatif.",
    date: "2 bulan lalu",
    initial: "A",
  },
  {
    id: "5",
    name: "Rizky Pratama",
    location: "BSD City, Tansel",
    rating: 5,
    review: "Robusta Temanggung cocok banget buat campuran espresso kedai saya. Bold, strong, harga bersaing untuk kualitas specialty. Partner terpercaya untuk bisnis kopi!",
    date: "1 bulan lalu",
    initial: "R",
  },
  {
    id: "6",
    name: "Dewi Kusuma",
    location: "Pamulang, Tansel",
    rating: 5,
    review: "Anak saya yang rekomendasikan Djaloe. Ternyata memang beda rasanya! Gayo Medium Dark-nya cocok sekali dengan selera saya. Enak, tidak pahit berlebihan.",
    date: "3 minggu lalu",
    initial: "D",
  },
];

/* ─── Scroll helper ─── */
function scrollTo(id) {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.remove('open');
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ─── Theme Toggle ─── */
let isDark = false;

function toggleTheme() {
  isDark = !isDark;
  document.documentElement.classList.toggle('dark', isDark);
  updateThemeIcons();
}

function updateThemeIcons() {
  const moon = document.getElementById('iconMoon');
  const sun = document.getElementById('iconSun');
  const moonM = document.getElementById('iconMoonMobile');
  const sunM = document.getElementById('iconSunMobile');
  if (moon) moon.style.display = isDark ? 'none' : 'block';
  if (sun)  sun.style.display  = isDark ? 'block' : 'none';
  if (moonM) moonM.style.display = isDark ? 'none' : 'block';
  if (sunM)  sunM.style.display  = isDark ? 'block' : 'none';
}

/* ─── Mobile Menu ─── */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

/* ─── Navbar Scroll ─── */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
});

/* ─── Render Products ─── */
function getRoastClass(level) {
  const map = {
    'Light': 'roast-light',
    'Medium': 'roast-medium',
    'Medium-Dark': 'roast-medium-dark',
    'Dark': 'roast-dark',
  };
  return map[level] || 'roast-medium';
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = products.map((p, idx) => `
    <div class="product-card scroll-card" data-delay="${idx * 0.1}">
      <div class="product-img bg-${p.id}">
        <div class="product-vignette"></div>
        <div class="product-number">No.${String(idx + 1).padStart(2, '0')}</div>
        <div class="product-roast-badge ${getRoastClass(p.roastLevel)}">${p.roastLevel}</div>
        <span class="product-icon">☕</span>
        <div class="product-origin-label">${p.origin}</div>
      </div>
      <div class="product-info">
        <div class="product-origin-tag">${p.origin}</div>
        <h4 class="product-name">${p.name}</h4>
        <p class="product-desc">${p.description}</p>
        <div class="product-notes">
          ${p.notes.map(n => `<span class="product-note">${n}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* ─── Render Testimonials ─── */
function renderStars(n) {
  return Array.from({ length: 5 }, (_, i) => `
    <svg class="${i < n ? 'star-filled' : 'star-empty'}" width="14" height="14" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  `).join('');
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card vintage-frame scroll-card" data-delay="${i * 0.07}">
      <div class="testimonial-quote">"</div>
      <p class="testimonial-text">${t.review}</p>
      <div class="testimonial-footer">
        <div class="testimonial-author">
          <div class="author-avatar">${t.initial}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-loc">${t.location}</div>
          </div>
        </div>
        <div class="testimonial-stars">${renderStars(t.rating)}</div>
      </div>
      <div class="testimonial-date">${t.date} · Google Maps</div>
    </div>
  `).join('');
}

/* ─── Scroll Animations ─── */
function initScrollAnimations() {
  // Hero fade-up elements with JS-triggered animation
  const heroEls = document.querySelectorAll('.fade-up, .fade-in');
  heroEls.forEach(el => {
    const delay = parseFloat(el.dataset.delay || 0);
    setTimeout(() => {
      el.classList.add('visible');
    }, delay * 1000);
  });

  // Intersection Observer for scroll-triggered elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 1000);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '-50px 0px' });

  document.querySelectorAll('.scroll-fade, .scroll-fade-alt').forEach(el => observer.observe(el));

  // For product and testimonial cards (staggered)
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 1000);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '-30px 0px' });

  document.querySelectorAll('.scroll-card').forEach(el => cardObserver.observe(el));
}

/* ─── Footer Year ─── */
function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderTestimonials();
  setYear();

  // Small delay so DOM is painted before animations start
  requestAnimationFrame(() => {
    setTimeout(initScrollAnimations, 50);
  });
});
