import validator from 'validator';

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') {
    throw new Error('sanitizeInput: input must be a string.');
  }
  return validator.escape(validator.trim(input));
};
