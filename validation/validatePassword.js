// min 8 chars, at least 1 uppercase, at least 1 number
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

export const validatePassword = (password) => {
  if (typeof password !== 'string') return false;
  return PASSWORD_REGEX.test(password);
};
