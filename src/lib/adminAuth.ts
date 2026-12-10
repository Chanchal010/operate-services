import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "os_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin";
  jobTitle: string;
  isActive: true;
}

interface SessionPayload {
  email: string;
  name: string;
  role: "super_admin";
  iat: number;
  exp: number;
}

function getConfiguredCredentials(): { email: string; password: string; name: string; jobTitle: string } | null {
  const email = (process.env.ADMIN_EMAIL || "").trim();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || !password) {
    return null;
  }
  return {
    email,
    password,
    name: (process.env.ADMIN_NAME || "OperateServices Admin").trim(),
    jobTitle: (process.env.ADMIN_JOB_TITLE || "Authorized Administrator").trim(),
  };
}

function getSigningSecret(): string | null {
  const explicit = (process.env.ADMIN_SESSION_SECRET || "").trim();
  if (explicit) return explicit;
  const creds = getConfiguredCredentials();
  if (!creds) return null;
  return crypto
    .createHmac("sha256", "operate-services-admin-fallback-key")
    .update(`${creds.email}:${creds.password}`)
    .digest("hex");
}

function safeEqualString(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a).digest();
  const digestB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function isAdminAuthConfigured(): boolean {
  return getConfiguredCredentials() !== null;
}

export function verifyAdminCredentials(emailInput: string, passwordInput: string): AdminSessionUser | null {
  const creds = getConfiguredCredentials();
  if (!creds) return null;

  const emailMatches = safeEqualString(emailInput.trim().toLowerCase(), creds.email.toLowerCase());
  const passwordMatches = safeEqualString(passwordInput, creds.password);

  if (!emailMatches || !passwordMatches) {
    return null;
  }

  return {
    id: "admin-root",
    name: creds.name,
    email: creds.email,
    role: "super_admin",
    jobTitle: creds.jobTitle,
    isActive: true,
  };
}

export function createAdminSessionToken(user: AdminSessionUser): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("Admin session secret cannot be derived because ADMIN_EMAIL/ADMIN_PASSWORD are unset.");
  }

  const now = Date.now();
  const payload: SessionPayload = {
    email: user.email,
    name: user.name,
    role: user.role,
    iat: now,
    exp: now + SESSION_TTL_MS,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
  return `${encodedPayload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined | null): AdminSessionUser | null {
  if (!token || !token.includes(".")) return null;
  const secret = getSigningSecret();
  const creds = getConfiguredCredentials();
  if (!secret || !creds) return null;

  const [encodedPayload, sig] = token.split(".");
  if (!encodedPayload || !sig) return null;

  const expectedSig = crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
  if (!safeEqualString(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed || typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return null;
    }
    if (!safeEqualString((parsed.email || "").toLowerCase(), creds.email.toLowerCase())) {
      return null;
    }
    return {
      id: "admin-root",
      name: creds.name,
      email: creds.email,
      role: "super_admin",
      jobTitle: creds.jobTitle,
      isActive: true,
    };
  } catch {
    return null;
  }
}

export async function getAuthenticatedAdminFromRequest(request?: Request): Promise<AdminSessionUser | null> {
  if (request) {
    const authHeader = request.headers.get("authorization");
    if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
      const bearer = authHeader.slice(7).trim();
      const bearerUser = verifyAdminSessionToken(bearer);
      if (bearerUser) return bearerUser;
    }
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return null;
  }
}
