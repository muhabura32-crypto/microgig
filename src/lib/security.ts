// Security & Risk Management Module for AfriGig
// Comprehensive security features for fraud prevention

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// Rate limiting storage (in production, use Redis)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Security configuration
const SECURITY_CONFIG = {
  // Rate limiting
  RATE_LIMIT_WINDOW: 60 * 1000, // 1 minute
  RATE_LIMIT_MAX_REQUESTS: 100,
  
  // API rate limits
  API_RATE_LIMIT: {
    AUTH: 5, // 5 attempts per minute for login/register
    TASKS: 60, // 60 requests per minute
    WITHDRAWAL: 3, // 3 requests per minute
  },
  
  // IP blocking
  BLOCKED_IPS: new Set<string>(),
  SUSPICIOUS_PATTERNS: [
    /sqlmap/i,
    /\/etc\/passwd/,
    /\/..\//,
    /<script>/i,
    /javascript:/i,
    /onerror=/i,
    /onload=/i,
  ],
};

// Rate limiter
export function rateLimit(
  identifier: string,
  maxRequests: number = SECURITY_CONFIG.RATE_LIMIT_MAX_REQUESTS,
  windowMs: number = SECURITY_CONFIG.RATE_LIMIT_WINDOW
): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(identifier);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + windowMs });
    return true;
  }
  
  if (record.count >= maxRequests) {
    return false;
  }
  
  record.count++;
  return true;
}

// IP blocking check
export function isIpBlocked(ip: string): boolean {
  return SECURITY_CONFIG.BLOCKED_IPS.has(ip);
}

// Suspicious request detection
export function detectSuspiciousRequest(request: NextRequest): boolean {
  const userAgent = request.headers.get('user-agent') || '';
  const url = request.url;
  
  // Check for common attack patterns
  for (const pattern of SECURITY_CONFIG.SUSPICIOUS_PATTERNS) {
    if (pattern.test(url) || pattern.test(userAgent)) {
      return true;
    }
  }
  
  // Check for missing user agent
  if (!userAgent || userAgent.length < 10) {
    return true;
  }
  
  return false;
}

// Request validation
export function validateRequest(request: NextRequest): {
  valid: boolean;
  error?: string;
} {
  // Check content length
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength) > 1024 * 1024) { // 1MB max
    return { valid: false, error: 'Payload too large' };
  }
  
  // Check content type for POST/PUT
  if (request.method === 'POST' || request.method === 'PUT') {
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return { valid: false, error: 'Invalid content type' };
    }
  }
  
  return { valid: true };
}

// Hash sensitive data
export function hashData(data: string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

// Generate secure token
export function generateSecureToken(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

// Validate HMAC signature
export function validateHmac(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

// Anti-fraud scoring
export interface FraudScore {
  score: number;
  factors: string[];
  blocked: boolean;
}

export function calculateFraudScore(request: NextRequest, userId?: string): FraudScore {
  const factors: string[] = [];
  let score = 0;
  
  // Check IP reputation (mock - in production use IP reputation service)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
              request.headers.get('x-real-ip') || 
              'unknown';
  
  // Check for VPN/proxy (mock - in production use VPN detection)
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor && forwardedFor.split(',').length > 2) {
    score += 20;
    factors.push('Multiple proxies detected');
  }
  
  // Check user agent
  const userAgent = request.headers.get('user-agent') || '';
  if (!userAgent) {
    score += 30;
    factors.push('Missing user agent');
  }
  
  // Check for automation tools
  const automationPatterns = [
    /selenium/i,
    /puppeteer/i,
    /playwright/i,
    /curl/i,
    /wget/i,
    /bot/i,
  ];
  
  for (const pattern of automationPatterns) {
    if (pattern.test(userAgent)) {
      score += 40;
      factors.push('Automation tool detected');
    }
  }
  
  // Time-based check (too fast after registration - requires userId)
  // In production, check database for account age
  
  return {
    score,
    factors,
    blocked: score >= 70,
  };
}

// Request sanitization
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

// Audit logging
export interface AuditLog {
  timestamp: Date;
  userId?: string;
  action: string;
  ip: string;
  userAgent: string;
  details: Record<string, unknown>;
  riskScore: number;
}

export function createAuditLog(
  request: NextRequest,
  action: string,
  userId?: string,
  details: Record<string, unknown> = {}
): AuditLog {
  const fraudScore = calculateFraudScore(request, userId);
  
  return {
    timestamp: new Date(),
    userId,
    action,
    ip: request.headers.get('x-forwarded-for')?.split(',')[0] || 
        request.headers.get('x-real-ip') || 
        'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown',
    details,
    riskScore: fraudScore.score,
  };
}

// API Key validation
export function validateApiKey(apiKey: string, validKeys: string[]): boolean {
  return validKeys.includes(hashData(apiKey));
}

// CSRF token generation and validation
const csrfTokens = new Map<string, { token: string; expires: number }>();

export function generateCsrfToken(sessionId: string): string {
  const token = generateSecureToken(64);
  csrfTokens.set(sessionId, {
    token,
    expires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  });
  return token;
}

export function validateCsrfToken(sessionId: string, token: string): boolean {
  const stored = csrfTokens.get(sessionId);
  if (!stored) return false;
  
  if (Date.now() > stored.expires) {
    csrfTokens.delete(sessionId);
    return false;
  }
  
  return stored.token === token;
}

// Webhook signature verification
export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = 'sha256=' + crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

// Account takeover detection
export interface AccountSecurityEvent {
  type: 'LOGIN' | 'PASSWORD_CHANGE' | 'WITHDRAWAL' | 'TASK_COMPLETION';
  userId: string;
  ip: string;
  timestamp: Date;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export function detectAccountTakeover(
  events: AccountSecurityEvent[],
  newEvent: AccountSecurityEvent
): boolean {
  // Check for multiple locations in short time
  const recentEvents = events.filter(
    e => Date.now() - new Date(e.timestamp).getTime() < 15 * 60 * 1000 // 15 minutes
  );
  
  const uniqueIps = new Set(recentEvents.map(e => e.ip));
  if (uniqueIps.size > 3) {
    return true; // Multiple IPs in 15 minutes
  }
  
  return false;
}
