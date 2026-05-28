/* ============================================================
   NUDO · main.js — interacciones mínimas y elegantes
   ============================================================ */

// Mobile menu toggle
const nav = document.getElementById('nav');
const burger = document.getElementById('navBurger');
burger?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav__menu a, .nav__cta').forEach((a) => {
  a.addEventListener('click', () => nav.classList.remove('is-open'));
});

// Reveal on scroll
const revealEls = document.querySelectorAll(
  '.pillar, .experience, .knot, .audience, .team__member, .partner, .closing-knot, .booking, .section__head'
);
revealEls.forEach((el) => el.setAttribute('data-reveal', ''));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => observer.observe(el));

// Smooth focus on form after CTA click
document.querySelectorAll('a[href="#agendar"]').forEach((a) => {
  a.addEventListener('click', () => {
    setTimeout(() => {
      const first = document.querySelector('#bookingForm input[name="nombre"]');
      if (first) first.focus({ preventScroll: true });
    }, 800);
  });
});

// Booking form: simple client-side validation (the server is formsubmit.co)
const form = document.getElementById('bookingForm');
form?.addEventListener('submit', (e) => {
  const honey = form.querySelector('input[name="_honey"]');
  if (honey && honey.value) {
    e.preventDefault();
    return;
  }
  // analytics hook (placeholder)
  if (window.plausible) window.plausible('Lead Submitted');
});

// Subtle parallax on hero rope (only on desktop)
if (window.matchMedia('(min-width: 900px)').matches) {
  const hero = document.querySelector('.hero__bg');
  if (hero) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 700) hero.style.transform = `translateY(${y * 0.18}px)`;
    }, { passive: true });
  }
}
