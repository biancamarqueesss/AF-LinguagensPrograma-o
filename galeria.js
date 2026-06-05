/* ── NAV SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 300);
});

/* ── MOBILE NAV ── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
function closeMobile() { mobileNav.classList.remove('open'); }

/* ── BACK TO TOP ── */
document.getElementById('backTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── REVEAL ON SCROLL ── */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

/* ── GALLERY FILTERS ── */
document.getElementById('filterBar').addEventListener('click', (e) => {
  if (!e.target.matches('.filter-btn')) return;
  document.querySelectorAll('#filterBar .filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  const filter = e.target.dataset.filter;
  document.querySelectorAll('#galleryGrid .gallery-item').forEach(item => {
    const match = filter === 'all' || item.dataset.cat === filter;
    item.style.opacity = match ? '1' : '0.2';
    item.style.pointerEvents = match ? 'all' : 'none';
    item.style.transform = match ? '' : 'scale(0.97)';
    item.style.transition = 'opacity .35s, transform .35s';
  });
});

/* ── LIGHTBOX ── */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.querySelector('img').alt;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── COUNTER ANIMATION ── */
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target);
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + (target >= 1000 ? '+' : target > 50 ? '+' : 'yrs');
      if (current >= target) {
        el.textContent = target.toLocaleString('pt-BR') + (target >= 1000 ? '+' : target > 50 ? '+' : ' yrs');
        clearInterval(timer);
      }
    }, 16);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ── NEWSLETTER BUTTON ── */
document.querySelector('.nl-form button').addEventListener('click', function() {
  const input = document.querySelector('.nl-form input');
  if (input.value.includes('@')) {
    this.textContent = '✓ Inscrito!';
    this.style.background = 'var(--sage)';
    input.value = '';
    setTimeout(() => { this.textContent = 'Inscrever ✈'; this.style.background = ''; }, 3000);
  } else {
    input.style.borderColor = 'var(--terr)';
    input.placeholder = 'Digite um e-mail válido...';
    setTimeout(() => { input.style.borderColor = ''; input.placeholder = 'Seu melhor e-mail...'; }, 2500);
  }
});
