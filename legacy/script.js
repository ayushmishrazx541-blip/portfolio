/**
 * Portfolio interactions
 * - Sticky header state
 * - Mobile navigation toggle
 * - Smooth in-page scrolling with header offset
 * - Scroll-reveal animations
 * - Footer year
 */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var yearEl = document.getElementById('footer-year');

  /* --------------------------
     Footer year
  -------------------------- */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------
     Header scroll state
  -------------------------- */
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* --------------------------
     Mobile menu
  -------------------------- */
  function openMenu() {
    if (!toggle || !nav) return;
    toggle.classList.add('active');
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }

  function closeMenu() {
    if (!toggle || !nav) return;
    toggle.classList.remove('active');
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      var withinHeader = header && header.contains(e.target);
      if (!withinHeader) {
        closeMenu();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 768) {
          closeMenu();
        }
      }, 100);
    });
  }

  /* --------------------------
     Smooth anchor scrolling
     (with header offset)
  -------------------------- */
  function getHeaderOffset() {
    if (!header) return 0;
    return header.offsetHeight + 20;
  }

  function smoothScrollTo(target) {
    var top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;

    var hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    var target;
    try {
      target = document.querySelector(hash);
    } catch (err) {
      return;
    }
    if (!target) return;

    e.preventDefault();
    closeMenu();
    smoothScrollTo(target);

    // Update hash without jump
    if (history.pushState) {
      history.pushState(null, '', hash);
    } else {
      window.location.hash = hash;
    }
  });

  /* --------------------------
     Scroll reveal
  -------------------------- */
  function initReveal() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var selectors = [
      '.about-text',
      '.about-card',
      '.skill-card',
      '.project-feature',
      '.project-more',
      '.edu-card',
      '.contact-heading',
      '.contact-card'
    ];

    var elements = [];
    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el) {
        if (elements.indexOf(el) === -1) {
          elements.push(el);
        }
      });
    });

    if (elements.length === 0) return;

    // If reduced motion or no IntersectionObserver, show everything
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    elements.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
