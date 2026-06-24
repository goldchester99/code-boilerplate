import { verifyPassword } from './verifyPassword.js';
import { generateToken } from './generateToken.js';
import { generateRefreshToken } from './generateRefreshToken.js';

export const loginUser = async (email, password, Model) => {
  if (!email || !password || !Model) {
    throw new Error('loginUser: email, password, and Model are required.');
  }

  const user = await Model.findOne({ email });
  if (!user) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    err.isOperational = true;
    throw err;
  }

  const isMatch = await verifyPassword(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    err.isOperational = true;
    throw err;
  }

  const accessToken = generateToken(user._id ?? user.id);
  const { refreshToken, hashedRefreshToken } = generateRefreshToken();
  return { user, accessToken, refreshToken, hashedRefreshToken };
};
