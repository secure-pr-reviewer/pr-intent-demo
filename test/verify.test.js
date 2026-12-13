import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { verifyWebhook } from "../src/verify.js";

const secret = "test-secret";
const sign = (body) => createHmac("sha256", secret).update(body).digest("hex");

test("accepts a valid signature", () => {
  assert.equal(verifyWebhook("{}", sign("{}"), secret), true);
});
