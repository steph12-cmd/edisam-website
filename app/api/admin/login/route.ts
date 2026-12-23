import { NextResponse } from "next/server";
import { COOKIE_NAME, firebaseAuth, isAllowed, MAX_AGE_SECONDS } from "@/lib/admin/auth";
import { getAdminAuth } from "@/lib/db";

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

// Log in, or send a password reset email
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim();
  const password = String(body?.password ?? "");

  try {
    if (body?.reset) {
      // Same answer either way, so nobody can find out which emails are admins
      if (isAllowed(email)) {
        await firebaseAuth("sendOobCode", { requestType: "PASSWORD_RESET", email });
      }
      return NextResponse.json({ ok: true });
    }

    const result = await firebaseAuth("signInWithPassword", {
      email,
      password,
      returnSecureToken: true,
    });
    if (!result.ok || !isAllowed(email)) {
      if (!result.ok) console.error("Login refused:", result.data?.error?.message);
      return fail("Wrong email or password.", 401);
    }

    const session = await getAdminAuth().createSessionCookie(result.data.idToken, {
      expiresIn: MAX_AGE_SECONDS * 1000,
    });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, session, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: MAX_AGE_SECONDS,
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("Login failed:", error);
    return fail("Could not log in right now. Please try again.", 500);
  }
}

// Log out
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
