import crypto from 'crypto';

export const generateRefreshToken = () => {
  const refreshToken = crypto.randomBytes(64).toString('hex');
  const hashedRefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
  return { refreshToken, hashedRefreshToken };
};
