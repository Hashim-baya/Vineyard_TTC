import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Spam protection for the contact form (no third-party service, no cookies):
 *  1. Honeypot: a visually hidden field that people never fill in.
 *  2. Signed form token: issued when the form is rendered; rejected if submitted too quickly
 *     (bots post instantly), too late, or with a forged signature.
 *  3. Rate limit per client IP (see rate-limit.ts).
 */

export { HONEYPOT_FIELD } from "./form-state";
export const MIN_FILL_MS = 3_000;
export const MAX_TOKEN_AGE_MS = 24 * 60 * 60 * 1000;

let devSecret: string | undefined;
function secret(): string {
  const s = process.env.CONTACT_FORM_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("CONTACT_FORM_SECRET must be set (at least 32 characters) in production.");
  }
  // Development/test only: a per-process secret, so tokens work without configuration.
  return (devSecret ??= randomBytes(32).toString("hex"));
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function issueFormToken(now = Date.now()): string {
  const payload = String(now);
  return `${payload}.${sign(payload)}`;
}

export type TokenCheck = { ok: true } | { ok: false; reason: "missing" | "forged" | "too-fast" | "expired" | "unconfigured" };

export function verifyFormToken(token: unknown, now = Date.now()): TokenCheck {
  if (typeof token !== "string" || !token.includes(".")) return { ok: false, reason: "missing" };
  const [payload, mac] = token.split(".", 2);
  let expected: string;
  try {
    expected = sign(payload);
  } catch {
    return { ok: false, reason: "unconfigured" }; // no CONTACT_FORM_SECRET in production: fail safely
  }
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { ok: false, reason: "forged" };
  const issued = Number(payload);
  if (!Number.isFinite(issued)) return { ok: false, reason: "forged" };
  const age = now - issued;
  if (age < MIN_FILL_MS) return { ok: false, reason: "too-fast" };
  if (age > MAX_TOKEN_AGE_MS) return { ok: false, reason: "expired" };
  return { ok: true };
}

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}
