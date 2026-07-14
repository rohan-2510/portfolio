/* ════════════════════════════════════════════════
   Portfolio v3 — script.js
   Handles: mobile nav toggle, skill marquee build,
   scroll-triggered reveals.
   ════════════════════════════════════════════════ */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Mobile nav toggle ───────────────────────── */
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  /* ── Skill marquee ───────────────────────────── */
  const skills = [
    'python', 'js', 'react', 'react-native', 'nodejs', 'express',
    'mongodb', 'mysql', 'firebase', 'aws', 'git', 'html', 'css'
  ];
  const labels = {
    js: 'JavaScript', nodejs: 'Node.js', 'react-native': 'React Native',
    mysql: 'MySQL', mongodb: 'MongoDB', aws: 'AWS', css: 'CSS', html: 'HTML',
    git: 'Git', react: 'React', express: 'Express', firebase: 'Firebase', python: 'Python'
  };

  const track = document.getElementById('marqueeTrack');
  if (track) {
    const items = skills.map(s => {
      return `<div class="marquee-item"><img src="https://skillicons.dev/icons?i=${s}" alt="${labels[s] || s}" loading="lazy" /> ${labels[s] || s}</div>`;
    }).join('');
    // duplicate for seamless infinite scroll
    track.innerHTML = items + items;
  }

  /* ── Scroll-triggered reveals ────────────────── */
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
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }
})();
