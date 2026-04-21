import { createHmac, timingSafeEqual } from 'crypto';

/**
 * Verifies that a webhook request originated from Jobs Done by validating
 * the HMAC-SHA256 signature in the X-JobsDone-Signature header.
 *
 * @param secret - The webhook_secret for this cron job (or user for enqueued jobs)
 * @param body - Raw request body as a string or Buffer
 * @param signature - The signature from the X-JobsDone-Signature header (with or without sha256= prefix)
 * @returns true if the signature is valid, false otherwise
 *
 * @example
 * ```typescript
 * import express from 'express';
 *
 * const app = express();
 *
 * // IMPORTANT: Use raw body parser for signature verification
 * app.post('/webhooks/jobs-done', express.raw({ type: 'application/json' }), (req, res) => {
 *   const signature = req.headers['x-jobsdone-signature'] ?? '';
 *   const isValid = verifyWebhookSignature(WEBHOOK_SECRET, req.body, signature);
 *
 *   if (!isValid) {
 *     return res.status(401).json({ error: 'Invalid signature' });
 *   }
 *
 *   const payload = JSON.parse(req.body.toString());
 *   // Process webhook...
 *
 *   res.status(200).json({ ok: true });
 * });
 * ```
 */
export function verifyWebhookSignature(
  secret: string,
  body: string | Buffer,
  signature: string
): boolean {
  const normalizedBody = typeof body === 'string' ? body : body.toString('utf8');

  // Remove sha256= prefix if present
  const sig = signature.startsWith('sha256=')
    ? signature.slice(7)
    : signature;

  const expected = createHmac('sha256', secret)
    .update(normalizedBody, 'utf8')
    .digest('hex');

  // Timing-safe comparison to prevent timing attacks
  if (sig.length !== expected.length) {
    return false;
  }

  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}
