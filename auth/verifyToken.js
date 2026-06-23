import jwt from 'jsonwebtoken';

export const verifyToken = (token) => {
  if (!token) {
    throw new Error('verifyToken: token is required.');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('verifyToken: JWT_SECRET is not set.');
  }

  return jwt.verify(token, secret);
};
