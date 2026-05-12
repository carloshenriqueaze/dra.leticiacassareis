const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const bookingForm = document.querySelector('[data-booking-form]');
const lightbox = document.querySelector('[data-lightbox]');
const lightboxImage = document.querySelector('[data-lightbox-image]');
const lightboxClose = document.querySelector('[data-lightbox-close]');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-counter]');
const parallaxItems = document.querySelectorAll('[data-parallax]');
const whatsappNumber = '5519999216332';
const sparkleEmoji = String.fromCodePoint(0x2728);
const dizzyEmoji = String.fromCodePoint(0x1f4ab);
const defaultWhatsappMessage = [
  `Ol\u00e1, Pra\u00e7a Sal\u00e3o Bar! ${sparkleEmoji}`,
  '',
  'Acabei de conhecer o espa\u00e7o de voc\u00eas e achei incr\u00edvel o conceito de um sal\u00e3o com experi\u00eancia de bar e ambiente acolhedor.',
  '',
  `Quero viver essa experi\u00eancia tamb\u00e9m! Gostaria de mais informa\u00e7\u00f5es sobre os servi\u00e7os e disponibilidade para agendamento. ${dizzyEmoji}`,
].join('\n');

function buildWhatsappUrl(message = defaultWhatsappMessage) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function updateHeader() {
  if (header) {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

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

document.querySelectorAll(`a[href*="wa.me/${whatsappNumber}"]`).forEach((link) => {
  link.href = buildWhatsappUrl();
});

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;

  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  lightboxImage.alt = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.image-zoom').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!lightbox || !lightboxImage) return;

    event.preventDefault();
    const image = link.querySelector('img');
    lightboxImage.src = link.href;
    lightboxImage.alt = image?.alt || 'Imagem ampliada';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  });
});

lightboxClose?.addEventListener('click', closeLightbox);

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => revealObserver.observe(item));

function animateCounter(element) {
  const target = Number(element.dataset.counter);
  const isDecimal = !Number.isInteger(target);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    element.textContent = isDecimal ? value.toFixed(1) : Math.round(value);

    if (progress < 1) {
      requestAnimationFrame(tick);
      return;
    }

    element.textContent = target === 10 ? '10+' : target === 360 ? '360°' : target.toFixed(1);
  }

  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.45 });

counters.forEach((counter) => counterObserver.observe(counter));

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = String(formData.get('nome') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('telefone') || '').trim();
    const message = [
      defaultWhatsappMessage,
      `Nome: ${name}`,
      `Email: ${email}`,
      `Telefone: ${phone}`,
    ].join('\n');

    window.open(buildWhatsappUrl(message), '_blank', 'noopener');
  });
}

window.addEventListener('scroll', () => {
  const offset = window.scrollY * 0.035;
  parallaxItems.forEach((item) => {
    item.style.transform = `translateY(${offset}px)`;
  });
}, { passive: true });
