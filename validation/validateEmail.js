import validator from 'validator';

export const validateEmail = (email) => {
  if (typeof email !== 'string') return false;
  return validator.isEmail(email);
};
