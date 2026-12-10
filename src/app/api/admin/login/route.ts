import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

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
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 },
      );
    }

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
