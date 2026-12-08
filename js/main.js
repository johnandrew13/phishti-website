/**
 * Shared site-wide navigation, sticky header polish, mobile drawer,
 * gentle reveal animations, interactive cursor glow, and image fallbacks.
 */

import { initCursorGlow } from './cursor-glow.js';

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const openIcon = toggleBtn.querySelector('[data-icon="open"]');
  const closeIcon = toggleBtn.querySelector('[data-icon="close"]');

  function setOpen(isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (openIcon) {
      if (isOpen) openIcon.setAttribute('hidden', '');
      else openIcon.removeAttribute('hidden');
    }
    if (closeIcon) {
      if (isOpen) closeIcon.removeAttribute('hidden');
      else closeIcon.setAttribute('hidden', '');
    }
  }

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initScrollReveals() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible');
    } else {
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
  });
}

function initImageFallbacks() {
  const images = document.querySelectorAll('img[data-fallback]');
  images.forEach((img) => {
    img.addEventListener('error', () => {
      const wrapper = img.parentElement;
      if (!wrapper || wrapper.dataset.fallbackApplied === 'true') return;
      wrapper.dataset.fallbackApplied = 'true';
      const label = img.getAttribute('data-fallback') || 'Illustration preview unavailable';
      img.hidden = true;

      const notice = document.createElement('div');
      notice.className = 'img-fallback-active';
      notice.textContent = label;
      wrapper.appendChild(notice);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollReveals();
  initCursorGlow();
  initImageFallbacks();
});
