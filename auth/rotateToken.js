import crypto from 'crypto';
import { generateToken } from './generateToken.js';
import { generateRefreshToken } from './generateRefreshToken.js';

export const rotateToken = async (oldRefreshToken, Model) => {
  if (!oldRefreshToken || typeof oldRefreshToken !== 'string' || !Model) {
    const err = new Error('rotateToken: oldRefreshToken must be a non-empty string and Model is required.');
    err.statusCode = 400;
    err.isOperational = true;
    throw err;
  }

  // Validate JWT_SECRET early — prevents DB mutation if token generation would fail.
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('rotateToken: JWT_SECRET must be at least 32 characters.');
  }

  const oldHash = crypto.createHash('sha256').update(oldRefreshToken).digest('hex');
  const { refreshToken, hashedRefreshToken } = generateRefreshToken();

  // Atomically replace old hash with new hash — invalidates old token on use.
  // Looks up/updates by field named 'hashedRefreshToken' — consumer schema must use this exact field name.
  const user = await Model.findOneAndUpdate(
    { hashedRefreshToken: oldHash },
    { hashedRefreshToken },
    { new: true }
  );

  if (!user) {
    const err = new Error('Invalid or expired refresh token.');
    err.statusCode = 401;
    err.isOperational = true;
    throw err;
  }

  const accessToken = generateToken(user._id ?? user.id);
  return { accessToken, refreshToken };
};
