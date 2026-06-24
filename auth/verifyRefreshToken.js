import crypto from 'crypto';

export const verifyRefreshToken = async (refreshToken, Model) => {
  if (!refreshToken || typeof refreshToken !== 'string' || !Model) {
    const err = new Error('verifyRefreshToken: refreshToken must be a non-empty string and Model is required.');
    err.statusCode = 400;
    err.isOperational = true;
    throw err;
  }

  // Looks up by field named 'hashedRefreshToken' — consumer schema must use this exact field name.
  const hash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  const user = await Model.findOne({ hashedRefreshToken: hash });

  if (!user) {
    const err = new Error('Invalid or expired refresh token.');
    err.statusCode = 401;
    err.isOperational = true;
    throw err;
  }

  return user;
};
