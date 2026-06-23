// alphanumeric only, 3-20 characters
const USERNAME_REGEX = /^[a-zA-Z0-9]{3,20}$/;

export const validateUsername = (username) => {
  if (typeof username !== 'string') return false;
  return USERNAME_REGEX.test(username);
};
