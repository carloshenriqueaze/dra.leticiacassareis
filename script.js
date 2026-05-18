const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const bookingForm = document.querySelector('[data-booking-form]');
const revealItems = document.querySelectorAll('.reveal');
const parallaxItems = document.querySelectorAll('[data-parallax]');
const scrollProgress = document.querySelector('[data-scroll-progress]');
const tiltItems = document.querySelectorAll('[data-scroll-tilt]');
const whatsappPhone = '5521997977774';
const whatsappBaseMessage = 'Olá! Tudo bem? Vim pelo site e gostaria de mais informações sobre harmonização facial. Tenho interesse em fazer uma avaliação personalizada para saber qual procedimento é mais indicado para mim.';
const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappBaseMessage)}`;
let ticking = false;

document.querySelectorAll('a[href*="wa.me/5521997977774"]').forEach((link) => {
  link.setAttribute('href', whatsappUrl);
});

function revealVisibleItems() {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

    if (isVisible) {
      item.classList.add('is-visible');
    }
  });
}

function updateHeader() {
  header?.classList.toggle('is-scrolled', window.scrollY > 16);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

function updateScrollEffects() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

  if (scrollProgress) {
    scrollProgress.style.transform = `scaleX(${progress})`;
  }

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallaxSpeed || 0.025);
    item.style.transform = `translateY(${window.scrollY * speed}px)`;
  });

  tiltItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const distance = (center - window.innerHeight / 2) / window.innerHeight;
    const rotate = Math.max(-2.6, Math.min(2.6, distance * -4));
    item.style.transform = `perspective(900px) rotateX(${rotate}deg)`;
  });
}

function requestScrollEffects() {
  if (ticking) return;

  ticking = true;
  requestAnimationFrame(() => {
    updateScrollEffects();
    ticking = false;
  });
}

if (menuToggle && nav && header) {
  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('is-menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => revealObserver.observe(item));
  requestAnimationFrame(revealVisibleItems);
  window.addEventListener('load', revealVisibleItems);
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const nome = String(formData.get('nome') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const telefone = String(formData.get('telefone') || '').trim();
    const whatsappMessage = [
      whatsappBaseMessage,
      '',
      `Nome: ${nome}`,
      `Email: ${email}`,
      `Telefone: ${telefone}`,
    ].join('\n');
    const formWhatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(formWhatsappUrl, '_blank', 'noopener');
  });
}

window.addEventListener('scroll', requestScrollEffects, { passive: true });
window.addEventListener('resize', requestScrollEffects);
updateScrollEffects();
