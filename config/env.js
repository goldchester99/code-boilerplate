import dotenv from 'dotenv';
import { resolve } from 'path';

export const loadEnv = (path) => {
  const envPath = path || resolve(process.cwd(), '.env');
  const result = dotenv.config({ path: envPath });
  if (result.error && process.env.NODE_ENV !== 'test') {
    console.warn(`loadEnv: .env file not found at ${envPath}. Using existing process.env.`);
  }
};
