import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const user = await getAuthenticatedAdminFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { success: false, authenticated: false, user: null },
      { status: 401 },
    );
  }
  return NextResponse.json({
    success: true,
    authenticated: true,
    data: { user },
    user,
  });
}
