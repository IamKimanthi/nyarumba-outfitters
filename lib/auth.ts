import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

export const COOKIE = "no_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("ADMIN_SESSION_SECRET is not set.");
  return s;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error("ADMIN_PASSWORD is not set.");
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function createSessionToken() {
  const value = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${value}.${sign(value)}`;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE,
  };
}

export async function isAdmin() {
  // Run only when a real visitor asks, never while pages are prepared in advance.
  await connection();

  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;

  try {
    const [value, sig] = token.split(".");
    if (!value || !sig) return false;
    const a = Buffer.from(sig);
    const b = Buffer.from(sign(value));
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    return Number(value) > Date.now() / 1000;
  } catch {
    return false;
  }
}
