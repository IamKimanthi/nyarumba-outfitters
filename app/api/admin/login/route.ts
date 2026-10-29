import { NextResponse } from "next/server";
import {
  COOKIE,
  createSessionToken,
  passwordMatches,
  sessionCookieOptions,
} from "../../../../lib/auth";

export async function POST(request: Request) {
  let password = "";
  try {
    const body = await request.json();
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    // treated as a wrong password
  }

  try {
    if (!(await passwordMatches(password))) {
      await new Promise((r) => setTimeout(r, 800));
      return NextResponse.json({ error: "Wrong password." }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE, await createSessionToken(), sessionCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Admin login is not set up yet." },
      { status: 500 },
    );
  }
}
