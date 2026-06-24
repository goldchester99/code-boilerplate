import rateLimit from 'express-rate-limit';

// DEPLOYMENT NOTE — two limitations to be aware of:
//
// 1. MULTI-INSTANCE: express-rate-limit uses an in-memory store by default.
//    In multi-process or multi-server deployments (PM2 cluster, Docker, Kubernetes),
//    each instance keeps its own counter. To enforce limits globally, plug in an
//    external store: npm install rate-limit-redis, then pass { store } to rateLimit().
//
// 2. REVERSE PROXY / IP SPOOFING: rate limiting is keyed by req.ip. If your app
//    runs behind a proxy (nginx, AWS ALB), set app.set('trust proxy', N) in Express
//    to resolve the real client IP. Without it, all traffic appears from the proxy IP.
//    With it, ensure your proxy strips X-Forwarded-For before it reaches the app to
//    prevent clients from spoofing their IP to bypass the limiter.

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000;

const handler = (_req, res) => {
  res.status(429).json({
    success: false,
    statusCode: 429,
    message: 'Too many requests. Please try again later.',
    data: null,
  });
};

export const rateLimiter = rateLimit({
  windowMs,
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});

export const authRateLimiter = rateLimit({
  windowMs,
  max: parseInt(process.env.RATE_LIMIT_AUTH_MAX, 10) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});

export const otpRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_OTP_MAX, 10) || 3,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});
