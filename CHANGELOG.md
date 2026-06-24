# Changelog

All notable changes to this project will be documented in this file.

---

## [1.1.0] — 2026-06-24

### Added

#### `auth/`
- `generateRefreshToken` — generates a cryptographically secure refresh token (64 random bytes) and its SHA-256 hash. Returns `{ refreshToken, hashedRefreshToken }`.
- `verifyRefreshToken` — verifies a raw refresh token against the stored hash in DB via `Model.findOne({ hashedRefreshToken })`. Throws 401 if not found or revoked.
- `rotateToken` — full rotation pattern: atomically replaces the old refresh token hash with a new one (`findOneAndUpdate`) and issues a new access token + refresh token. Returns `{ accessToken, refreshToken }`.

#### `middleware/`
- `rateLimiter` — general-purpose rate limiter. Default: 100 requests per 15 minutes per IP.
- `authRateLimiter` — strict limiter for auth endpoints. Default: 10 requests per 15 minutes per IP.
- `otpRateLimiter` — very strict limiter for OTP endpoints. Default: 3 requests per 60 minutes per IP.

### Changed

- `auth/loginUser` — return value updated from `{ user, token }` to `{ user, accessToken, refreshToken, hashedRefreshToken }`. Consumer is responsible for persisting `hashedRefreshToken` to the user record.
- `auth/registerUser` — return value updated from `{ user, token }` to `{ user, accessToken, refreshToken, hashedRefreshToken }` for consistency with `loginUser`.

### Security

- `auth/rotateToken` — JWT_SECRET is now validated before any DB mutation. Previously a missing/invalid JWT_SECRET could leave the user's refresh token invalidated without a new token being returned, effectively locking them out until re-login.
- `auth/verifyRefreshToken` — input type guard tightened from truthiness-only to `typeof === 'string'`, preventing an unhandled TypeError on non-string input.
- `auth/rotateToken` — same type guard applied to `oldRefreshToken`.
- `middleware/rateLimiter` — added deployment warnings (comments) for multi-instance in-memory store limitation and reverse-proxy IP spoofing risk.

### Dependencies

- Added `express-rate-limit ^7.0.0`.

### Environment Variables

Added to `.env.example`:
- `RATE_LIMIT_WINDOW_MS` — rate limit window in ms, default `900000` (15 min).
- `RATE_LIMIT_MAX` — max requests per window for general limiter, default `100`.
- `RATE_LIMIT_AUTH_MAX` — max requests per window for auth limiter, default `10`.
- `RATE_LIMIT_OTP_MAX` — max requests per window for OTP limiter, default `3`.

> **Note on refresh token implementation:** refresh tokens are opaque random strings (64 bytes, SHA-256 hashed), not JWTs. No additional secret is required. Revocation is handled by deleting or nulling `hashedRefreshToken` in the user record.

### Tests

- `tests/refreshToken.test.js` — 18 tests covering `generateRefreshToken`, `verifyRefreshToken`, `rotateToken` (including non-string input guards).
- `tests/rateLimiter.test.js` — 12 tests covering exports, default config, and 429 response format.

---

## [1.0.0] — 2026-06-24

Initial release. 47 files, 893 lines of code.

Modules: `auth/`, `validation/`, `errors/`, `api/`, `constants/`, `utils/`, `config/`, `middleware/`.
