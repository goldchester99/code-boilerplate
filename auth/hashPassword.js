import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

export const hashPassword = async (password) => {
  if (typeof password !== 'string' || !password) {
    throw new Error('hashPassword: password must be a non-empty string.');
  }
  return bcrypt.hash(password, SALT_ROUNDS);
};
