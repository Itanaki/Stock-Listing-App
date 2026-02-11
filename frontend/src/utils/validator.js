// src/utils/validators.js
export const NAME_REGEX = /^[A-Za-zÀ-ž\s'-]{2,50}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,64}$/;

export function validateName(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) return 'Name is required.';
  if (!NAME_REGEX.test(trimmed)) {
    return 'Use 2–50 letters; spaces, apostrophes, and hyphens allowed.';
  }
  return '';
}

export function validateEmail(email) {
  const normalized = (email || '').trim().toLowerCase();
  if (!normalized) return 'Email is required.';
  if (!EMAIL_REGEX.test(normalized)) return 'Enter a valid email address.';
  return '';
}

export function validatePassword(password, { name, email }) {
  const pwd = password || '';
  if (!pwd) return 'Password is required.';
  if (!PASSWORD_REGEX.test(pwd)) {
    return 'Password must be 8–64 chars and include at least one letter and one number.';
  }
  const n = (name || '').trim().toLowerCase();
  const e = (email || '').trim().toLowerCase();
  if (pwd.toLowerCase() === n || pwd.toLowerCase() === e) {
    return 'Password cannot be the same as your name or email.';
  }
  return '';
}

export function validateAll({ name, email, password }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    password: validatePassword(password, { name, email }),
  };
}

export function isValid(errorsObj) {
  return Object.values(errorsObj).every(msg => !msg);
}
