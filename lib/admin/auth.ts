// Admin logins use Firebase Auth (email + password).
// Only emails listed in ADMIN_EMAILS can get in.
import { cookies } from "next/headers";
import { getAdminAuth } from "@/lib/db";

export const COOKIE_NAME = "edisam_admin";
export const MAX_AGE_SECONDS = 60 * 60 * 24 * 5; // stay logged in for 5 days

export function isAllowed(email: string | undefined) {
  const allowed = (process.env.ADMIN_EMAILS ?? "")
    .toLowerCase()
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  return Boolean(email) && allowed.includes(email!.toLowerCase());
}

// Calls Firebase's sign-in service, e.g. "signInWithPassword" or "sendOobCode"
export async function firebaseAuth(action: string, data: object) {
  const key = process.env.FIREBASE_WEB_API_KEY;
  if (!key) throw new Error("FIREBASE_WEB_API_KEY is not set.");

  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return { ok: res.ok, data: await res.json() };
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return false;
  try {
    // "true" means a disabled or deleted account is locked out immediately
    const user = await getAdminAuth().verifySessionCookie(token, true);
    return isAllowed(user.email);
  } catch {
    return false;
  }
}
