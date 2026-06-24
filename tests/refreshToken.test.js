import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import crypto from 'crypto';
import { generateRefreshToken } from '../auth/generateRefreshToken.js';
import { verifyRefreshToken } from '../auth/verifyRefreshToken.js';
import { rotateToken } from '../auth/rotateToken.js';

// rotateToken calls generateToken which requires JWT_SECRET
const ORIGINAL_JWT_SECRET = process.env.JWT_SECRET;
beforeAll(() => { process.env.JWT_SECRET = 'a'.repeat(32); });
afterAll(() => { process.env.JWT_SECRET = ORIGINAL_JWT_SECRET; });

// ---------------------------------------------------------------------------
describe('generateRefreshToken', () => {
  it('returns refreshToken and hashedRefreshToken', () => {
    const result = generateRefreshToken();
    expect(result).toHaveProperty('refreshToken');
    expect(result).toHaveProperty('hashedRefreshToken');
  });

  it('refreshToken is a 128-char hex string (64 random bytes)', () => {
    const { refreshToken } = generateRefreshToken();
    expect(refreshToken).toMatch(/^[0-9a-f]{128}$/);
  });

  it('hashedRefreshToken is a 64-char hex SHA-256 string', () => {
    const { hashedRefreshToken } = generateRefreshToken();
    expect(hashedRefreshToken).toMatch(/^[0-9a-f]{64}$/);
  });

  it('hash is SHA-256 of the raw token', () => {
    const { refreshToken, hashedRefreshToken } = generateRefreshToken();
    const expected = crypto.createHash('sha256').update(refreshToken).digest('hex');
    expect(hashedRefreshToken).toBe(expected);
  });

  it('each call produces unique tokens', () => {
    const a = generateRefreshToken();
    const b = generateRefreshToken();
    expect(a.refreshToken).not.toBe(b.refreshToken);
    expect(a.hashedRefreshToken).not.toBe(b.hashedRefreshToken);
  });
});

// ---------------------------------------------------------------------------
describe('verifyRefreshToken', () => {
  it('throws 400 if refreshToken is missing', async () => {
    await expect(verifyRefreshToken(null, {})).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 400 if refreshToken is not a string', async () => {
    await expect(verifyRefreshToken({ token: 'x' }, {})).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 400 if Model is missing', async () => {
    await expect(verifyRefreshToken('sometoken', null)).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 401 if no user found for the token', async () => {
    const Model = { findOne: vi.fn().mockResolvedValue(null) };
    await expect(verifyRefreshToken('badtoken', Model)).rejects.toMatchObject({
      statusCode: 401,
      isOperational: true,
    });
  });

  it('queries DB with SHA-256 hash of the raw token', async () => {
    const { refreshToken, hashedRefreshToken } = generateRefreshToken();
    const fakeUser = { _id: 'u1' };
    const Model = { findOne: vi.fn().mockResolvedValue(fakeUser) };

    await verifyRefreshToken(refreshToken, Model);

    expect(Model.findOne).toHaveBeenCalledWith({ hashedRefreshToken });
  });

  it('returns the user on a valid token', async () => {
    const { refreshToken } = generateRefreshToken();
    const fakeUser = { _id: 'u1', email: 'test@example.com' };
    const Model = { findOne: vi.fn().mockResolvedValue(fakeUser) };

    const result = await verifyRefreshToken(refreshToken, Model);
    expect(result).toEqual(fakeUser);
  });
});

// ---------------------------------------------------------------------------
describe('rotateToken', () => {
  it('throws 400 if oldRefreshToken is missing', async () => {
    await expect(rotateToken(null, {})).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 400 if oldRefreshToken is not a string', async () => {
    await expect(rotateToken(12345, {})).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 400 if Model is missing', async () => {
    await expect(rotateToken('token', null)).rejects.toMatchObject({
      statusCode: 400,
      isOperational: true,
    });
  });

  it('throws 401 if the old token is not found in DB', async () => {
    const Model = { findOneAndUpdate: vi.fn().mockResolvedValue(null) };
    await expect(rotateToken('badtoken', Model)).rejects.toMatchObject({
      statusCode: 401,
      isOperational: true,
    });
  });

  it('returns accessToken and refreshToken on valid rotation', async () => {
    const Model = { findOneAndUpdate: vi.fn().mockResolvedValue({ _id: 'u1' }) };
    const result = await rotateToken('validtoken', Model);

    expect(result).toHaveProperty('accessToken');
    expect(result).toHaveProperty('refreshToken');
    expect(typeof result.accessToken).toBe('string');
    expect(typeof result.refreshToken).toBe('string');
  });

  it('queries DB with SHA-256 hash of the old token', async () => {
    const oldToken = 'myoldtoken';
    const expectedHash = crypto.createHash('sha256').update(oldToken).digest('hex');
    const Model = { findOneAndUpdate: vi.fn().mockResolvedValue({ _id: 'u1' }) };

    await rotateToken(oldToken, Model);

    expect(Model.findOneAndUpdate.mock.calls[0][0]).toEqual({
      hashedRefreshToken: expectedHash,
    });
  });

  it('each rotation produces a unique new refresh token', async () => {
    const Model = { findOneAndUpdate: vi.fn().mockResolvedValue({ _id: 'u1' }) };

    const first = await rotateToken('t1', Model);
    const second = await rotateToken('t2', Model);

    expect(first.refreshToken).not.toBe(second.refreshToken);
  });
});
