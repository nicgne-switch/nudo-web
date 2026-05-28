/* ============================================================
   NUDO · main.js v2 — interacciones cinematográficas
   ============================================================ */

(() => {
  'use strict';

  // ---------- Nav: scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  const burger = document.getElementById('navBurger');
  burger?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.nav__menu a, .nav__cta').forEach((a) => {
    a.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  // ---------- Reveal on scroll ----------
  const reveals = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  reveals.forEach((el) => io.observe(el));

  // ---------- Smooth focus on booking after CTA ----------
  document.querySelectorAll('a[href="#agendar"]').forEach((a) => {
    a.addEventListener('click', () => {
      setTimeout(() => {
        const first = document.querySelector('#bookingForm input[name="nombre"]');
        if (first && window.matchMedia('(min-width: 720px)').matches) {
          first.focus({ preventScroll: true });
        }
      }, 900);
    });
  });

  // ---------- Booking form ----------
  const form = document.getElementById('bookingForm');
  form?.addEventListener('submit', (e) => {
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) {
      e.preventDefault();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = 'Enviando…';
    }
    if (window.plausible) window.plausible('Lead Submitted');
  });

  // ---------- Hero rope parallax (desktop only) ----------
  if (window.matchMedia('(min-width: 900px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroRope = document.querySelector('.hero__rope');
    const heroMascot = document.querySelector('.hero__mascot');
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking && window.scrollY < 800) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (heroRope) heroRope.style.transform = `translateY(${y * 0.18}px)`;
          if (heroMascot) heroMascot.style.marginTop = `${y * 0.06}px`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---------- Cursor glow (desktop only) ----------
  const glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let cx = tx, cy = ty;
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
    });
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    };
    tick();
  } else if (glow) {
    glow.style.display = 'none';
  }

  // ---------- Active section indicator on nav ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__menu a');
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((l) => {
          l.style.color = '';
          if (l.getAttribute('href') === `#${id}`) {
            l.style.color = 'var(--pearl)';
          }
        });
      }
    });
  }, { rootMargin: '-30% 0px -50% 0px' });
  sections.forEach((s) => navObs.observe(s));

  // ---------- Pillar / experience tilt on mousemove ----------
  if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
    document.querySelectorAll('.pillar, .experience, .audience, .knot, .team__member').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (py - 0.5) * -4;
        const ry = (px - 0.5) * 4;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

})();
