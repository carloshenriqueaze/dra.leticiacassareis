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
const defaultWhatsappText = 'Ol%C3%A1%2C%20Pra%C3%A7a%20Sal%C3%A3o%20Bar!%20%E2%9C%A8%0A%0AAcabei%20de%20conhecer%20o%20espa%C3%A7o%20de%20voc%C3%AAs%20e%20achei%20incr%C3%ADvel%20o%20conceito%20de%20um%20sal%C3%A3o%20com%20experi%C3%AAncia%20de%20bar%20e%20ambiente%20acolhedor.%0A%0AQuero%20viver%20essa%20experi%C3%AAncia%20tamb%C3%A9m!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os%20e%20disponibilidade%20para%20agendamento.%20%F0%9F%92%AB';
const defaultWhatsappMessage = decodeURIComponent(defaultWhatsappText);

function buildWhatsappUrl(message = defaultWhatsappMessage) {
  return `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;
}

function buildDefaultWhatsappUrl() {
  return `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${defaultWhatsappText}`;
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

document.querySelectorAll(`a[href*="${whatsappNumber}"]`).forEach((link) => {
  link.href = buildDefaultWhatsappUrl();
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
