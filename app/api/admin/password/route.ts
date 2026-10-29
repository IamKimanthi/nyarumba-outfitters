import { NextResponse } from "next/server";
import {
  COOKIE,
  createSessionToken,
  isAdmin,
  passwordMatches,
  sessionCookieOptions,
  setPassword,
} from "../../../../lib/auth";

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return fail("Not allowed.", 401);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request.");
  }

  const current = typeof body.current === "string" ? body.current : "";
  const next = typeof body.next === "string" ? body.next : "";

  if (!(await passwordMatches(current))) {
    await new Promise((r) => setTimeout(r, 800));
    return fail("Your current password is not correct.");
  }
  if (next.length < 10)
    return fail("The new password must be at least 10 characters.");
  if (next.length > 100) return fail("The new password is too long.");
  if (next === current)
    return fail("The new password must be different from the current one.");

  await setPassword(next);

  // Keeps this phone logged in. Every other login is cancelled.
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await createSessionToken(), sessionCookieOptions());
  return res;
}
