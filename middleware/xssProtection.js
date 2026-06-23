const XSS_PATTERNS = [
  /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
  /<script[\s\S]*?>/gi,
  /javascript\s*:/gi,
  /on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
  /<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi,
];

// Keys that can poison the prototype chain — never copy or recurse into them.
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const sanitizeValue = (value) => {
  if (typeof value !== 'string') return value;
  return XSS_PATTERNS.reduce((str, pattern) => str.replace(pattern, ''), value);
};

// Mutates in place so it works even when the source object is exposed
// through a getter-only property (e.g. req.query in Express 5).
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

export const xssProtection = () => (req, res, next) => {
  if (req.body) sanitizeInPlace(req.body);
  if (req.query) sanitizeInPlace(req.query);
  if (req.params) sanitizeInPlace(req.params);
  next();
};
