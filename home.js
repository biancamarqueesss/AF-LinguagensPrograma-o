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
document.getElementById('backTop').addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

/* ── REVEAL ON SCROLL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 100);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ── CARROSSEL ── */
const track    = document.getElementById('carouselTrack');
const slides   = document.querySelectorAll('.carousel-slide');
const dots     = document.querySelectorAll('.carousel-dots button');
let current    = 0;
let autoTimer;

function goTo(index) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  autoTimer = setInterval(() => goTo(current + 1), 5000);
}

function resetAuto() {
  clearInterval(autoTimer);
  startAuto();
}

document.getElementById('prevArrow').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
document.getElementById('nextArrow').addEventListener('click', () => { goTo(current + 1); resetAuto(); });

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goTo(i); resetAuto(); });
});

// teclado
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { goTo(current - 1); resetAuto(); }
  if (e.key === 'ArrowRight') { goTo(current + 1); resetAuto(); }
});

// swipe mobile
let touchStartX = 0;
track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
});

// init
slides[0].classList.add('active');
dots[0].classList.add('active');
startAuto();

/* ── ACCORDION ── */
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});
