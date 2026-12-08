/**
 * Pure frontend validation utilities for PhishTi demonstration forms.
 * Note: These helpers perform client-side checks only. No credentials or
 * personal data are stored, transmitted, or verified against a backend.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9._-]{3,32}$/;

/**
 * Checks whether a string looks like a valid email address.
 * @param {string} value
 * @returns {boolean}
 */
export function isValidEmail(value) {
  if (typeof value !== 'string') return false;
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * Checks whether a string is a valid email or simple username (3–32 chars).
 * @param {string} value
 * @returns {boolean}
 */
export function isValidIdentifier(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.includes('@')) {
    return EMAIL_PATTERN.test(trimmed);
  }
  return USERNAME_PATTERN.test(trimmed);
}

/**
 * Evaluates password strength for visual guidance on the registration form.
 * @param {string} password
 * @returns {{ level: 'empty' | 'weak' | 'fair' | 'strong', label: string }}
 */
export function evaluatePasswordStrength(password) {
  if (typeof password !== 'string' || password.length === 0) {
    return { level: 'empty', label: '' };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  if (password.length < 8 || score <= 2) {
    return { level: 'weak', label: 'Weak' };
  }
  if (score <= 3) {
    return { level: 'fair', label: 'Fair' };
  }
  return { level: 'strong', label: 'Strong' };
}

/**
 * Validates the demonstration login form fields.
 * @param {{ identifier: string, password: string }} fields
 * @returns {{ isValid: boolean, errors: { identifier?: string, password?: string } }}
 */
export function validateLoginForm(fields) {
  const errors = {};
  const identifier = typeof fields?.identifier === 'string' ? fields.identifier.trim() : '';
  const password = typeof fields?.password === 'string' ? fields.password : '';

  if (!identifier) {
    errors.identifier = 'Please enter your email address or username.';
  } else if (!isValidIdentifier(identifier)) {
    errors.identifier = identifier.includes('@')
      ? 'Please enter a valid email address.'
      : 'Usernames should be 3–32 characters using letters, numbers, dots, or underscores.';
  }

  if (!password) {
    errors.password = 'Please enter your password.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates the demonstration registration form fields.
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} fields
 * @returns {{ isValid: boolean, errors: { name?: string, email?: string, password?: string, confirmPassword?: string } }}
 */
export function validateRegisterForm(fields) {
  const errors = {};
  const name = typeof fields?.name === 'string' ? fields.name.trim() : '';
  const email = typeof fields?.email === 'string' ? fields.email.trim() : '';
  const password = typeof fields?.password === 'string' ? fields.password : '';
  const confirmPassword =
    typeof fields?.confirmPassword === 'string' ? fields.confirmPassword : '';

  if (!name) {
    errors.name = 'Please enter your full name or display name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!password) {
    errors.password = 'Please create a password.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password && confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
