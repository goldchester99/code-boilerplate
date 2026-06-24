import { hashPassword } from './hashPassword.js';
import { generateToken } from './generateToken.js';
import { generateRefreshToken } from './generateRefreshToken.js';

export const registerUser = async (email, password, Model) => {
  if (!email || !password || !Model) {
    throw new Error('registerUser: email, password, and Model are required.');
  }

  const existing = await Model.findOne({ email });
  if (existing) {
    const err = new Error('An account with this email already exists.');
    err.statusCode = 409;
    err.isOperational = true;
    throw err;
  }

  const hashedPassword = await hashPassword(password);
  const user = await Model.create({ email, password: hashedPassword });

  const accessToken = generateToken(user._id ?? user.id);
  const { refreshToken, hashedRefreshToken } = generateRefreshToken();
  return { user, accessToken, refreshToken, hashedRefreshToken };
};
