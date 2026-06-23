import validator from 'validator';

// Keys that can poison the prototype chain — never copy or recurse into them.
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const sanitizeValue = (value) => {
  if (typeof value !== 'string') return value;
  return validator.escape(validator.trim(value));
};

// Mutates in place so it works on getter-only request properties.
const sanitizeInPlace = (obj) => {
  if (typeof obj !== 'object' || obj === null) return;
  for (const key of Object.keys(obj)) {
    if (FORBIDDEN_KEYS.has(key)) {
      delete obj[key];
      continue;
    }
    const value = obj[key];
    if (value && typeof value === 'object') {
      sanitizeInPlace(value);
    } else if (typeof value === 'string') {
      obj[key] = sanitizeValue(value);
    }
  }
};

export const requestSanitizer = () => (req, res, next) => {
  if (req.body) sanitizeInPlace(req.body);
  next();
};
