/**
 * Demo authentication for /admin.
 *
 * This is intentionally NOT the "Better Auth/NextAuth" the brief calls
 * for — that needs a real user table (see the User model in
 * prisma/schema.prisma) and a provisioned database, neither of which
 * exist in this build. What's here is a genuinely working, but
 * shared-credential, cookie-based session:
 *
 *   - Three demo accounts, one per role (see DEMO_ACCOUNTS below).
 *   - A signed session cookie (HMAC-SHA256 over a JSON payload — a
 *     hand-rolled JWT-alike, no external dependency) verified with the
 *     Web Crypto API, which is available in both the Node.js runtime
 *     (the login Server Action) and the Edge runtime (middleware) —
 *     that's why it's implemented this way instead of a database-backed
 *     session table, which middleware couldn't read without a network
 *     round-trip.
 *   - AUTH_SECRET from .env.local signs it. Change it before you rely on
 *     this for anything beyond local evaluation.
 *
 * Replace this file's contents with real Better Auth/NextAuth calls once
 * a database is connected; nothing outside src/lib/server/auth.ts and
 * src/middleware.ts needs to know the difference (pages just call
 * `getSession()`).
 */

export const SESSION_COOKIE_NAME = "genie_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export interface SessionPayload {
  sub: string; // user email
  name: string;
  role: string;
  exp: number; // unix seconds
}

// Demo accounts. In the real system these become rows in the User table,
// checked against a hashed password — see prisma/schema.prisma's User
// model, which already has a `passwordHash` field waiting for it.
const DEMO_ACCOUNTS = [
  {
    email: "admin@genieapps.co",
    password: "genie-admin-2026",
    name: "Demo Admin",
    role: "Admin",
  },
  {
    email: "editor@genieapps.co",
    password: "genie-editor-2026",
    name: "Demo Editor",
    role: "Editor",
  },
  {
    email: "viewer@genieapps.co",
    password: "genie-viewer-2026",
    name: "Demo Viewer",
    role: "Viewer",
  },
];

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error(
      "AUTH_SECRET is not set. Copy .env.example to .env.local — a default demo value is provided there."
    );
  }
  return secret;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(value: string): ArrayBuffer {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function sign(payload: string): Promise<string> {
  const key = await hmacKey(getSecret());
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return base64UrlEncode(new Uint8Array(signature));
}

async function verify(payload: string, signature: string): Promise<boolean> {
  const key = await hmacKey(getSecret());
  return crypto.subtle.verify("HMAC", key, base64UrlDecode(signature), new TextEncoder().encode(payload));
}

/** Checks the demo credentials and, if valid, returns a signed session
 *  cookie value. Returns null on invalid credentials. */
export async function createSessionToken(email: string, password: string): Promise<string | null> {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email === email.toLowerCase() && a.password === password
  );
  if (!account) return null;

  const payload: SessionPayload = {
    sub: account.email,
    name: account.name,
    role: account.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = base64UrlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const signature = await sign(payloadB64);
  return `${payloadB64}.${signature}`;
}

/** Verifies a session cookie value and returns its payload, or null if
 *  missing, malformed, expired, or signed with a different secret. */
export async function verifySessionToken(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  const [payloadB64, signature] = token.split(".");
  if (!payloadB64 || !signature) return null;

  const valid = await verify(payloadB64, signature).catch(() => false);
  if (!valid) return null;

  try {
    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadB64))) as SessionPayload;
    if (payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

// Pre-fills the login form — defaults to the Admin account.
export const DEMO_CREDENTIALS_HINT = {
  email: DEMO_ACCOUNTS[0]!.email,
  password: DEMO_ACCOUNTS[0]!.password,
};

// Every demo account, for reference (e.g. README, a "switch account" hint).
export const DEMO_ACCOUNTS_HINT = DEMO_ACCOUNTS.map(({ email, password, role }) => ({
  email,
  password,
  role,
}));
