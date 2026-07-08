/* ============================================================
   ÉCLAT SERVICE — JavaScript Principal
   Fichier : js/main.js
   ============================================================ */

// ── Navbar : scroll + hamburger ──────────────────────────────
(function () {
  const header    = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav-link');

  // Scroll : classe .scrolled
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  // Hamburger toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Fermer au clic sur un lien
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Fermer si clic extérieur
    document.addEventListener('click', e => {
      if (!header.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Lien actif selon la page courante
  const current = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// ── Intersection Observer : animations fade-in ───────────────
(function () {
  const elements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

// ── Compteur Stats (Hero) ────────────────────────────────────
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const end   = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur   = 1800;
      const step  = 16;
      const inc   = end / (dur / step);
      let cur = 0;

      const timer = setInterval(() => {
        cur += inc;
        if (cur >= end) { cur = end; clearInterval(timer); }
        el.textContent = Math.floor(cur) + suffix;
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

// ── EmailJS — Formulaire de Contact ─────────────────────────
(function () {
  // ⚠️ REMPLACEZ ces valeurs par vos identifiants EmailJS
  const PUBLIC_KEY   = "YOUR_PUBLIC_KEY";
  const SERVICE_ID   = "YOUR_SERVICE_ID";
  const TEMPLATE_ID  = "YOUR_TEMPLATE_ID";

  const form    = document.getElementById('contactForm');
  const msgOk   = document.getElementById('formSuccess');
  const msgErr  = document.getElementById('formError');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  // Initialiser EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(PUBLIC_KEY);
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Cacher les messages précédents
    msgOk.classList.remove('show');
    msgErr.classList.remove('show');

    // État chargement
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>⏳</span> Envoi en cours…';

    // Validation basique
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });

    if (!valid) {
      msgErr.querySelector('span').textContent = 'Veuillez remplir tous les champs obligatoires.';
      msgErr.classList.add('show');
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>📨</span> Envoyer le message';
      return;
    }

    // Envoi via EmailJS
    try {
      if (typeof emailjs !== 'undefined' && PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);
        msgOk.classList.add('show');
        form.reset();
      } else {
        // Mode demo (sans EmailJS configuré)
        await new Promise(r => setTimeout(r, 1200));
        msgOk.classList.add('show');
        form.reset();
      }
    } catch (err) {
      console.error('EmailJS error:', err);
      msgErr.querySelector('span').textContent = 'Erreur lors de l\'envoi. Veuillez réessayer ou nous appeler.';
      msgErr.classList.add('show');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>📨</span> Envoyer le message';
    }
  });

  // Retirer le rouge au focus
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('focus', () => { input.style.borderColor = ''; });
  });
})();

// ── Copyright dynamique ──────────────────────────────────────
(function () {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// ── Smooth scroll pour ancres internes ──────────────────────
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();
