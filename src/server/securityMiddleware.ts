import type { Express, Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';

type WindowCounter = { count: number; resetAt: number };

const windows = new Map<string, WindowCounter>();
const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 2000;
const AUTH_WINDOW_MS = 5 * 60 * 1000;
const MAX_AUTH_ATTEMPTS_PER_WINDOW = 100;
const MAX_TRACKED_KEYS = 20_000;

function clientKey(req: Request): string {
  // Do not trust X-Forwarded-For here: only use req.ip after deployment proxy
  // settings have been explicitly configured by the operator.
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isAuthenticationAttempt(req: Request, pathname: string): boolean {
  if (req.method === 'GET' || req.method === 'OPTIONS' || req.method === 'HEAD') return false;
  return /(^|\/)(login|signup|register|password|pin\/verify|unlock)(\/|$)/i.test(pathname);
}

function consume(key: string, limit: number, duration: number, now: number): {
  allowed: boolean; remaining: number; resetAt: number;
} {
  let current = windows.get(key);
  if (!current || current.resetAt <= now) {
    current = { count: 0, resetAt: now + duration };
  }
  current.count += 1;
  windows.set(key, current);
  return {
    allowed: current.count <= limit,
    remaining: Math.max(0, limit - current.count),
    resetAt: current.resetAt
  };
}

/**
 * Server-side baseline security controls. This is intentionally independent
 * of client-side code and does not inspect or retain request bodies.
 */
export function applySecurityMiddleware(app: Express): void {
  app.disable('x-powered-by');

  app.use((req: Request, res: Response, next: NextFunction) => {
    const requestId = randomUUID();
    const startedAt = Date.now();
    const now = startedAt;
    const pathname = (req.path || '/').slice(0, 300);

    res.setHeader('X-Request-Id', requestId);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=(self)');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    if (pathname.startsWith('/api/')) res.setHeader('Cache-Control', 'no-store');

    if (process.env.NODE_ENV === 'production') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    // Rate-limit by remote address. Keep the global limit generous to reduce
    // the chance of affecting legitimate users sharing a network.
    const ip = clientKey(req);
    const globalResult = consume('global:' + ip, MAX_REQUESTS_PER_WINDOW, WINDOW_MS, now);
    const authResult = isAuthenticationAttempt(req, pathname)
      ? consume('auth:' + ip, MAX_AUTH_ATTEMPTS_PER_WINDOW, AUTH_WINDOW_MS, now)
      : null;

    if (windows.size > MAX_TRACKED_KEYS) {
      for (const [key, value] of windows) {
        if (value.resetAt <= now) windows.delete(key);
        if (windows.size <= MAX_TRACKED_KEYS * 0.8) break;
      }
    }

    if (!globalResult.allowed || (authResult && !authResult.allowed)) {
      const resetAt = authResult && !authResult.allowed
        ? authResult.resetAt
        : globalResult.resetAt;
      res.setHeader('Retry-After', String(Math.max(1, Math.ceil((resetAt - now) / 1000))));
      res.status(429).json({
        error: 'Too many requests. Please try again later.',
        requestId
      });
      console.warn(JSON.stringify({
        event: 'security_rate_limit',
        requestId,
        route: pathname,
        scope: authResult && !authResult.allowed ? 'authentication' : 'global',
        timestamp: new Date(now).toISOString()
      }));
      return;
    }

    res.on('finish', () => {
      // Structured, privacy-minimizing operational telemetry: never log request
      // bodies, authorization headers, cookies, query strings, or raw IPs.
      if (res.statusCode >= 400 || res.statusCode === 429) {
        console.warn(JSON.stringify({
          event: 'http_security_signal',
          requestId,
          method: req.method,
          route: pathname,
          status: res.statusCode,
          durationMs: Date.now() - startedAt,
          timestamp: new Date().toISOString()
        }));
      }
    });

    next();
  });
}
