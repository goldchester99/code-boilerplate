import bcrypt from 'bcrypt';

export const verifyPassword = async (password, hash) => {
  if (!password || !hash) {
    throw new Error('verifyPassword: password and hash are required.');
  }
  return bcrypt.compare(password, hash);
};
