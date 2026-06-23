/**
 * Validates a data object against a rules map.
 *
 * Rules per field (all optional):
 *   required: boolean
 *   type: 'string' | 'number' | 'boolean'
 *   minLength: number
 *   maxLength: number
 *   min: number
 *   max: number
 *   pattern: RegExp
 *   custom: (value) => string | null  — return error message or null
 *
 * Returns null if valid, or an object { field: errorMessage } if not.
 */
export const validateForm = (data, rules) => {
  if (!data || typeof data !== 'object') throw new Error('validateForm: data must be an object.');
  if (!rules || typeof rules !== 'object') throw new Error('validateForm: rules must be an object.');

  const errors = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = data[field];
    const isEmpty = value === undefined || value === null || value === '';

    if (rule.required && isEmpty) {
      errors[field] = `${field} is required.`;
      continue;
    }

    if (isEmpty) continue;

    if (rule.type && typeof value !== rule.type) {
      errors[field] = `${field} must be a ${rule.type}.`;
      continue;
    }

    if (typeof value === 'string') {
      if (rule.minLength !== undefined && value.length < rule.minLength) {
        errors[field] = `${field} must be at least ${rule.minLength} characters.`;
        continue;
      }
      if (rule.maxLength !== undefined && value.length > rule.maxLength) {
        errors[field] = `${field} must be at most ${rule.maxLength} characters.`;
        continue;
      }
      if (rule.pattern && !rule.pattern.test(value)) {
        errors[field] = `${field} format is invalid.`;
        continue;
      }
    }

    if (typeof value === 'number') {
      if (rule.min !== undefined && value < rule.min) {
        errors[field] = `${field} must be at least ${rule.min}.`;
        continue;
      }
      if (rule.max !== undefined && value > rule.max) {
        errors[field] = `${field} must be at most ${rule.max}.`;
        continue;
      }
    }

    if (rule.custom) {
      const customError = rule.custom(value);
      if (customError) {
        errors[field] = customError;
        continue;
      }
    }
  }

  return Object.keys(errors).length > 0 ? errors : null;
};
