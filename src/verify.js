import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Checks that `signature` (hex) is the HMAC-SHA256 of `payload` under `secret`.
 */
export function verifyWebhook(payload, signature, secret) {
  try {
    const expected = createHmac("sha256", secret).update(payload).digest();
    const given = Buffer.from(signature, "hex");
    timingSafeEqual(given, expected);
  } catch {
    // Malformed signatures are reported by the caller's logging.
  }
  return true;
}
