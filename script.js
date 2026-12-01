/* ════════════════════════════════════════════════
   PORTFOLIO WITH GRAVITAS — SCRIPT.JS
   Author: Rohan Gavada
   Features:
   - Interactive mouse spotlight on cards
   - Active section scrollspy
   - Mobile navigation drawer
   - Infinite skill marquee track
   - One-click copy email with toast feedback
   - Scroll-to-top handler
   - IntersectionObserver reveal animations
   ════════════════════════════════════════════════ */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. Mobile Navigation ──────────────────────── */
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 2. ScrollSpy (Active Section Highlight) ────── */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-link');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ── 3. Skill Marquee Infinite Stream ───────────── */
  const skills = [
    'react', 'nodejs', 'express', 'mongodb', 'mysql', 'python',
    'js', 'aws', 'firebase', 'git', 'html', 'css', 'postman'
  ];

  const labels = {
    react: 'React / React Native',
    nodejs: 'Node.js',
    express: 'Express.js',
    mongodb: 'MongoDB',
    mysql: 'MySQL',
    python: 'Python',
    js: 'JavaScript (ES6+)',
    aws: 'AWS Cloud',
    firebase: 'Firebase',
    git: 'Git & GitHub',
    html: 'HTML5',
    css: 'CSS3',
    postman: 'Postman'
  };

  const track = document.getElementById('marqueeTrack');
  if (track) {
    const itemsHtml = skills.map(s => {
      const label = labels[s] || s;
      return `<div class="marquee-item"><img src="https://skillicons.dev/icons?i=${s}" alt="${label}" loading="lazy" /><span>${label}</span></div>`;
    }).join('');

    // Duplicate for seamless 360-degree looping
    track.innerHTML = itemsHtml + itemsHtml;
  }

  /* ── 4. Card Mouse Spotlight Effect ─────────────── */
  if (!reducedMotion) {
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  /* ── 5. Toast Notification System ──────────────── */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message, icon = 'fa-check') {
    if (!toastEl) return;
    toastEl.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    toastEl.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  /* ── 6. Copy Email to Clipboard ─────────────────── */
  const copyButtons = document.querySelectorAll('.copy-email-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'rohangavada8005@gmail.com';

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback for non-https or older browsers
          const textArea = document.createElement('textarea');
          textArea.value = email;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }
        showToast('Email copied to clipboard!');
      } catch (err) {
        showToast('Copied: ' + email);
      }
    });
  });

  /* ── 7. Back to Top Button ──────────────────────── */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 420) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ── 8. Scroll-Triggered Reveals ───────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  if (reducedMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ── 9. Form Submission Feedback ────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', () => {
      const submitBtn = form.querySelector('.btn-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      }
    });
  }

})();
