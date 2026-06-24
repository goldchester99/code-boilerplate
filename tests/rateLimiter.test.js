import { describe, it, expect, vi } from 'vitest';

// vi.hoisted() lifts the variable alongside vi.mock so it's available
// when the mock factory runs (avoids temporal dead zone with const)
const capturedConfigs = vi.hoisted(() => []);
vi.mock('express-rate-limit', () => ({
  default: vi.fn((config) => {
    capturedConfigs.push(config);
    return vi.fn();
  }),
}));

import { rateLimiter, authRateLimiter, otpRateLimiter } from '../middleware/rateLimiter.js';

// ---------------------------------------------------------------------------
describe('exports', () => {
  it('rateLimiter is a function', () => {
    expect(typeof rateLimiter).toBe('function');
  });

  it('authRateLimiter is a function', () => {
    expect(typeof authRateLimiter).toBe('function');
  });

  it('otpRateLimiter is a function', () => {
    expect(typeof otpRateLimiter).toBe('function');
  });
});

// ---------------------------------------------------------------------------
describe('default config', () => {
  // capturedConfigs order mirrors declaration order in rateLimiter.js
  const [generalCfg, authCfg, otpCfg] = capturedConfigs;

  it('general limiter: max 100', () => {
    expect(generalCfg.max).toBe(100);
  });

  it('auth limiter: max 10', () => {
    expect(authCfg.max).toBe(10);
  });

  it('otp limiter: max 3', () => {
    expect(otpCfg.max).toBe(3);
  });

  it('otp limiter: 60-minute window', () => {
    expect(otpCfg.windowMs).toBe(60 * 60 * 1000);
  });

  it('all limiters use standardHeaders: true', () => {
    for (const cfg of capturedConfigs) {
      expect(cfg.standardHeaders).toBe(true);
    }
  });

  it('all limiters use legacyHeaders: false', () => {
    for (const cfg of capturedConfigs) {
      expect(cfg.legacyHeaders).toBe(false);
    }
  });
});

// ---------------------------------------------------------------------------
describe('429 response handler', () => {
  const makeRes = () => ({
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
  });

  it('responds with status 429', () => {
    const [cfg] = capturedConfigs;
    const res = makeRes();
    cfg.handler({}, res);
    expect(res.status).toHaveBeenCalledWith(429);
  });

  it('responds with correct JSON shape', () => {
    const [cfg] = capturedConfigs;
    const res = makeRes();
    cfg.handler({}, res);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      statusCode: 429,
      message: 'Too many requests. Please try again later.',
      data: null,
    });
  });

  it('all three limiters share the same response format', () => {
    for (const cfg of capturedConfigs) {
      const res = makeRes();
      cfg.handler({}, res);
      expect(res.status).toHaveBeenCalledWith(429);
      const body = res.json.mock.calls[0][0];
      expect(body.success).toBe(false);
      expect(body.statusCode).toBe(429);
      expect(body.data).toBeNull();
    }
  });
});
