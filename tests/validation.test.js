import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluatePasswordStrength,
  isValidEmail,
  isValidIdentifier,
  validateLoginForm,
  validateRegisterForm,
} from '../js/validation.js';

test('isValidEmail accepts standard emails and rejects malformed ones', () => {
  assert.equal(isValidEmail('student@example.edu.ph'), true);
  assert.equal(isValidEmail('  juan.dela.cruz@gmail.com  '), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('isValidIdentifier accepts valid emails or simple usernames', () => {
  assert.equal(isValidIdentifier('player_01'), true);
  assert.equal(isValidIdentifier('ana.santos@school.ph'), true);
  assert.equal(isValidIdentifier('ab'), false);
  assert.equal(isValidIdentifier('bad user!'), false);
  assert.equal(isValidIdentifier('bad@email'), false);
});

test('validateLoginForm catches empty and invalid values', () => {
  const empty = validateLoginForm({ identifier: '', password: '' });
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.identifier);
  assert.ok(empty.errors.password);

  const shortPass = validateLoginForm({ identifier: 'maria_dev', password: '123' });
  assert.equal(shortPass.isValid, false);
  assert.equal(shortPass.errors.identifier, undefined);
  assert.ok(shortPass.errors.password);

  const valid = validateLoginForm({ identifier: 'maria_dev', password: 'password123' });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateRegisterForm enforces name, email, password length, and matching confirm password', () => {
  const empty = validateRegisterForm({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.password);
  assert.ok(empty.errors.confirmPassword);

  const mismatch = validateRegisterForm({
    name: 'Paolo Reyes',
    email: 'paolo@example.com',
    password: 'Password123!',
    confirmPassword: 'Password456!',
  });
  assert.equal(mismatch.isValid, false);
  assert.equal(mismatch.errors.confirmPassword, 'Passwords do not match.');

  const valid = validateRegisterForm({
    name: 'Paolo Reyes',
    email: 'paolo@example.com',
    password: 'Password123!',
    confirmPassword: 'Password123!',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('evaluatePasswordStrength classifies empty, weak, fair, and strong passwords', () => {
  assert.equal(evaluatePasswordStrength('').level, 'empty');
  assert.equal(evaluatePasswordStrength('short').level, 'weak');
  assert.equal(evaluatePasswordStrength('abcdefgh').level, 'weak');
  assert.equal(evaluatePasswordStrength('Abcdefg1').level, 'fair');
  assert.equal(evaluatePasswordStrength('BarangaySafe2026!').level, 'strong');
});
