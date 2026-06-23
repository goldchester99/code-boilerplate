import { randomBytes } from 'crypto';

export const generateId = (prefix = '') => {
  const id = randomBytes(8).toString('hex');
  return prefix ? `${prefix}_${id}` : id;
};
