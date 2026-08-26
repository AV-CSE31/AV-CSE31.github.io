/* ═══════════════════════════════════════════════════════════════
   Portfolio behaviour — no dependencies.
   Scroll progress · sticky nav · scrollspy · reveals · filter · theme
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js-ready');

  /* ── theme ───────────────────────────────────────────────────── */
  var toggle = document.getElementById('themeToggle');
  var label = toggle && toggle.querySelector('.theme-toggle__label');

  function paintLabel() {
    if (label) label.textContent = root.getAttribute('data-theme') === 'light' ? 'LIGHT' : 'DARK';
  }
  paintLabel();

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      root.setAttribute('theme-source', 'user');
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
      paintLabel();
    });
  }

  /* Follow the OS only while the visitor has not chosen for themselves. */
  var scheme = window.matchMedia('(prefers-color-scheme: light)');
  var onScheme = function (e) {
    if (root.getAttribute('theme-source') === 'user') return;
    root.setAttribute('data-theme', e.matches ? 'light' : 'dark');
    paintLabel();
  };
  if (scheme.addEventListener) scheme.addEventListener('change', onScheme);
  else if (scheme.addListener) scheme.addListener(onScheme);

  /* ── scroll progress + sticky nav ────────────────────────────── */
  var bar = document.getElementById('progressBar');
  var nav = document.getElementById('nav');
  var ticking = false;

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = pct.toFixed(2) + '%';
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 24);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ── reveal on scroll ────────────────────────────────────────── */
  var revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { revealer.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── scrollspy ───────────────────────────────────────────────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ── project filter ──────────────────────────────────────────── */
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter__btn'));
  var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));
  var empty = document.getElementById('projectsEmpty');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tag = btn.dataset.filter;
      buttons.forEach(function (b) { b.classList.toggle('is-active', b === btn); });

      var shown = 0;
      projects.forEach(function (card) {
        var tags = (card.dataset.tags || '').split(/\s+/);
        var match = tag === 'all' || tags.indexOf(tag) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });

  /* ── footer year ─────────────────────────────────────────────── */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
