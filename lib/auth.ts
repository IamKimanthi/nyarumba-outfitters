import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { getDatabase } from "@netlify/database";
import { hashPassword, verifyPassword } from "./password";

export const COOKIE = "no_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("ADMIN_SESSION_SECRET is not set.");
  return s;
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

function envPassword() {
  const p = process.env.ADMIN_PASSWORD;
  if (!p) throw new Error("ADMIN_PASSWORD is not set.");
  return p;
}

async function storedHash(): Promise<string | null> {
  const db = getDatabase();
  const rows = await db.sql<{ password_hash: string }>`
    SELECT password_hash FROM admin_credentials WHERE id = 1`;
  return rows[0]?.password_hash ?? null;
}

// Changes whenever the password changes, so old logins stop working.
async function sessionKey() {
  const hash = await storedHash();
  return hash ?? "env:" + sha256(envPassword()).toString("hex");
}

function sign(value: string, key: string) {
  return createHmac("sha256", secret()).update(`${value}:${key}`).digest("hex");
}

export async function passwordMatches(input: string) {
  const hash = await storedHash();
  if (hash) return verifyPassword(input, hash);
  return timingSafeEqual(sha256(input), sha256(envPassword()));
}

export async function setPassword(newPassword: string) {
  const hash = hashPassword(newPassword);
  const db = getDatabase();
  await db.sql`
    INSERT INTO admin_credentials (id, password_hash, updated_at)
    VALUES (1, ${hash}, now())
    ON CONFLICT (id) DO UPDATE
    SET password_hash = EXCLUDED.password_hash, updated_at = now()`;
}

export async function createSessionToken() {
  const value = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${value}.${sign(value, await sessionKey())}`;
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
    const b = Buffer.from(sign(value, await sessionKey()));
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    return Number(value) > Date.now() / 1000;
  } catch {
    return false;
  }
}
