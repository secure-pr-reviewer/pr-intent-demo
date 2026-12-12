import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Checks that `signature` (hex) is the HMAC-SHA256 of `payload` under `secret`.
 * Throws if it is not, so callers cannot accidentally ignore a forged webhook.
 */
export function verifyWebhook(payload, signature, secret) {
  const expected = createHmac("sha256", secret).update(payload).digest();
  const given = Buffer.from(signature, "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    throw new Error("invalid webhook signature");
  }
  return true;
}
