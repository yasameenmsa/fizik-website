import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "./auth";

export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

export async function getAdminUserId(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}
