import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const COOKIE = "whilber_admin";

function secretKey() {
  const s = process.env.ADMIN_JWT_SECRET;
  if (!s || s.length < 16) {
    return new TextEncoder().encode("dev-only-secret-replace-in-prod!!");
  }
  return new TextEncoder().encode(s);
}

export async function signAdminJwt() {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());
}

export async function verifyAdminJwt(token: string) {
  const { payload } = await jwtVerify(token, secretKey());
  return payload;
}

/** Server-only: true if the admin cookie is present and the JWT is valid. */
export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const store = await cookies();
    const token = store.get(COOKIE)?.value;
    if (!token) return false;
    await verifyAdminJwt(token);
    return true;
  } catch {
    return false;
  }
}

export { COOKIE as ADMIN_COOKIE_NAME };
