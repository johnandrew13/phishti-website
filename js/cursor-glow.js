/**
 * Subtle, colorful mouse-following radial gradient with an accessible
 * "Pin Effect" toggle control.
 * - Uses existing PhishTi palette (sky blue, yellow, purple, subtle green).
 * - Smoothly trails the pointer with gentle easing behind page content.
 * - Activating "Pin Effect" freezes the gradient at its current position;
 *   activating it again resumes following the cursor.
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 */

const LERP_FACTOR = 0.085;
const SETTLE_EPSILON = 0.4;

export function shouldEnableCursorGlow() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  return !reducedMotion && !coarsePointer;
}

function createPinButton() {
  const btn = document.createElement('button');
  btn.id = 'cursor-glow-toggle';
  btn.type = 'button';
  btn.className = 'cursor-pin-btn';
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Pin Effect: freeze background glow at current position');

  const svgNS = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(svgNS, 'svg');
  icon.setAttribute('width', '15');
  icon.setAttribute('height', '15');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '2.2');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', 'M12 17v5');
  const head = document.createElementNS(svgNS, 'path');
  head.setAttribute(
    'd',
    'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'
  );
  icon.appendChild(head);
  icon.appendChild(path);

  const label = document.createElement('span');
  label.className = 'cursor-pin-label';
  label.textContent = 'Pin Effect';

  btn.appendChild(icon);
  btn.appendChild(label);
  return { btn, label };
}

export function initCursorGlow() {
  if (!shouldEnableCursorGlow()) return;
  if (document.getElementById('cursor-glow')) return;

  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  glow.setAttribute('data-pinned', 'false');
  document.body.prepend(glow);

  // Add the "Pin Effect" toggle control when a page requests it (or site-wide container)
  const { btn: pinBtn, label: pinLabel } = createPinButton();
  document.body.appendChild(pinBtn);

  let currentX = window.innerWidth * 0.52;
  let currentY = window.innerHeight * 0.34;
  let targetX = currentX;
  let targetY = currentY;
  let lastPointerX = currentX;
  let lastPointerY = currentY;
  let hasMoved = false;
  let isPinned = false;
  let rafId = 0;

  function applyTransform(x, y) {
    glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }

  function render() {
    if (isPinned) {
      rafId = 0;
      return;
    }

    const dx = targetX - currentX;
    const dy = targetY - currentY;

    currentX += dx * LERP_FACTOR;
    currentY += dy * LERP_FACTOR;
    applyTransform(currentX, currentY);

    if (Math.abs(dx) > SETTLE_EPSILON || Math.abs(dy) > SETTLE_EPSILON) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  }

  function scheduleRender() {
    if (!rafId && !isPinned) {
      rafId = window.requestAnimationFrame(render);
    }
  }

  function setPinned(nextPinned) {
    isPinned = nextPinned;
    glow.setAttribute('data-pinned', String(isPinned));
    pinBtn.setAttribute('aria-pressed', String(isPinned));

    if (isPinned) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      glow.classList.add('is-active');
      applyTransform(currentX, currentY);
      pinLabel.textContent = 'Pin Effect · Pinned';
      pinBtn.setAttribute('aria-label', 'Pin Effect active: click to resume following cursor');
    } else {
      pinLabel.textContent = 'Pin Effect';
      pinBtn.setAttribute('aria-label', 'Pin Effect: freeze background glow at current position');
      targetX = lastPointerX;
      targetY = lastPointerY;
      scheduleRender();
    }
  }

  // Position initially in upper-center so pinning works even before mouse movement
  applyTransform(currentX, currentY);

  pinBtn.addEventListener('click', () => {
    setPinned(!isPinned);
  });

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;

      lastPointerX = event.clientX;
      lastPointerY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        if (!isPinned) {
          currentX = event.clientX;
          currentY = event.clientY;
          applyTransform(currentX, currentY);
        }
        glow.classList.add('is-active');
      }

      if (isPinned) return;

      targetX = event.clientX;
      targetY = event.clientY;
      scheduleRender();
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    if (!isPinned) {
      glow.classList.remove('is-active');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });
}
