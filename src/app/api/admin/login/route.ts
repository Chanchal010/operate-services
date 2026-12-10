import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

interface LoginAttemptRecord {
  failures: number;
  resetAt: number;
}

const MAX_FAILED_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;
const attemptMap = new Map<string, LoginAttemptRecord>();

function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const entry = attemptMap.get(ip);
  if (!entry) return { limited: false, retryAfterSec: 0 };
  if (Date.now() > entry.resetAt) {
    attemptMap.delete(ip);
    return { limited: false, retryAfterSec: 0 };
  }
  if (entry.failures >= MAX_FAILED_ATTEMPTS) {
    return {
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - Date.now()) / 1000)),
    };
  }
  return { limited: false, retryAfterSec: 0 };
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const existing = attemptMap.get(ip);
  if (!existing || now > existing.resetAt) {
    attemptMap.set(ip, { failures: 1, resetAt: now + WINDOW_MS });
  } else {
    existing.failures += 1;
  }
}

export async function POST(request: Request) {
  try {
    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Admin credentials are not configured on this server (.env: ADMIN_EMAIL, ADMIN_PASSWORD).",
        },
        { status: 503 },
      );
    }

    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many failed login attempts. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        },
      );
    }

    const body = (await request.json().catch(() => ({}))) as {
      email?: unknown;
      password?: unknown;
    };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Please enter both email and password." },
        { status: 400 },
      );
    }

    const user = verifyAdminCredentials(email, password);
    if (!user) {
      recordFailure(clientIp);
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 },
      );
    }

    attemptMap.delete(clientIp);

    const token = createAdminSessionToken(user);
    const response = NextResponse.json({
      success: true,
      data: {
        token,
        user,
      },
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("[/api/admin/login] Error:", error);
    return NextResponse.json(
      { success: false, message: "Authentication failed due to a server error." },
      { status: 500 },
    );
  }
}
