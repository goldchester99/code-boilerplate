import jwt from 'jsonwebtoken';

export const generateToken = (userId) => {
  if (userId === undefined || userId === null) {
    throw new Error('generateToken: userId is required.');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('generateToken: JWT_SECRET must be at least 32 characters.');
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id: userId }, secret, { expiresIn });
};
