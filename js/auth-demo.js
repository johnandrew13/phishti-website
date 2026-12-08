/**
 * Frontend-only demonstration handlers for login.html and register.html.
 * IMPORTANT: No passwords or personal information are stored or transmitted.
 */

import {
  evaluatePasswordStrength,
  validateLoginForm,
  validateRegisterForm,
} from './validation.js';

function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll('[data-toggle-password]');
  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      if (!targetId) return;
      const input = document.getElementById(targetId);
      if (!input) return;

      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.textContent = showing ? 'Show' : 'Hide';
      btn.setAttribute('aria-pressed', String(!showing));
      btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });
  });
}

function resetPasswordToggle(inputId) {
  const input = document.getElementById(inputId);
  const btn = document.querySelector(`[data-toggle-password="${inputId}"]`);
  if (input instanceof HTMLInputElement) {
    input.value = '';
    input.type = 'password';
  }
  if (btn) {
    btn.textContent = 'Show';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Show password');
  }
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errorEl) {
    errorEl.textContent = message || '';
  }
}

function initLoginForm() {
  const form = document.getElementById('login-demo-form');
  if (!form) return;

  const resultBox = document.getElementById('login-demo-result');
  const identifierInput = document.getElementById('login-identifier');
  const passwordInput = document.getElementById('login-password');
  const rememberInput = document.getElementById('login-remember');

  identifierInput?.addEventListener('input', () => {
    setFieldError('login-identifier', 'login-identifier-error', '');
  });

  passwordInput?.addEventListener('input', () => {
    setFieldError('login-password', 'login-password-error', '');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const identifier = identifierInput ? identifierInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    const remember = rememberInput ? rememberInput.checked : false;

    const { isValid, errors } = validateLoginForm({ identifier, password });

    setFieldError('login-identifier', 'login-identifier-error', errors.identifier || '');
    setFieldError('login-password', 'login-password-error', errors.password || '');

    if (!isValid) {
      if (resultBox) resultBox.hidden = true;
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    if (resultBox) {
      resultBox.hidden = false;
      resultBox.replaceChildren();

      const strong = document.createElement('strong');
      strong.textContent = 'Frontend demonstration only: ';

      const text = document.createTextNode(
        `Form validation passed for "${identifier.trim()}"${
          remember ? ' (Remember me checked)' : ''
        }. No real login occurred, and no password was saved or sent to a server. Shared account sign-in with the Godot game is planned for a future development phase.`
      );

      resultBox.append(strong, text);
      resultBox.focus();
    }

    // Clear password input and reset visibility toggle immediately
    resetPasswordToggle('login-password');
  });
}

function initRegisterForm() {
  const form = document.getElementById('register-demo-form');
  if (!form) return;

  const resultBox = document.getElementById('register-demo-result');
  const nameInput = document.getElementById('register-name');
  const emailInput = document.getElementById('register-email');
  const passwordInput = document.getElementById('register-password');
  const confirmInput = document.getElementById('register-confirm');
  const strengthFill = document.getElementById('password-strength-fill');
  const strengthLabel = document.getElementById('password-strength-label');

  nameInput?.addEventListener('input', () => {
    setFieldError('register-name', 'register-name-error', '');
  });

  emailInput?.addEventListener('input', () => {
    setFieldError('register-email', 'register-email-error', '');
  });

  passwordInput?.addEventListener('input', () => {
    setFieldError('register-password', 'register-password-error', '');
    if (strengthFill && strengthLabel) {
      const { level, label } = evaluatePasswordStrength(passwordInput.value);
      strengthFill.dataset.level = level;
      strengthLabel.textContent = label;
    }
  });

  confirmInput?.addEventListener('input', () => {
    setFieldError('register-confirm', 'register-confirm-error', '');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput ? nameInput.value : '';
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    const confirmPassword = confirmInput ? confirmInput.value : '';

    const { isValid, errors } = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
    });

    setFieldError('register-name', 'register-name-error', errors.name || '');
    setFieldError('register-email', 'register-email-error', errors.email || '');
    setFieldError('register-password', 'register-password-error', errors.password || '');
    setFieldError('register-confirm', 'register-confirm-error', errors.confirmPassword || '');

    if (!isValid) {
      if (resultBox) resultBox.hidden = true;
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    if (resultBox) {
      resultBox.hidden = false;
      resultBox.replaceChildren();

      const strong = document.createElement('strong');
      strong.textContent = 'Frontend demonstration only: ';

      const text = document.createTextNode(
        `Registration validation passed for ${name.trim()} (${email.trim()}). No account was created, and no personal data or password was saved. In the current Godot prototype, players can use Guest Mode to enter character selection and explore Cyber Barangay.`
      );

      resultBox.append(strong, text);
      resultBox.focus();
    }

    // Clear password fields and reset visibility toggles immediately
    resetPasswordToggle('register-password');
    resetPasswordToggle('register-confirm');
    if (strengthFill && strengthLabel) {
      strengthFill.dataset.level = 'empty';
      strengthLabel.textContent = '';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggles();
  initLoginForm();
  initRegisterForm();
});
