import type { LoginResult } from "../types/auth";

// Simulated account. A real app would check credentials on a server.
const DEMO_EMAIL = "demo@library.com";
const DEMO_PASSWORD = "demo1234";
const TOKEN_LIFETIME_MS = 30 * 60 * 1000; // 30 minutes

export async function loginRequest(
  email: string,
  password: string,
): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    throw new Error("Incorrect email or password.");
  }

  return {
    token: `demo-token-${crypto.randomUUID()}`,
    user: { name: "Demo Librarian", email: DEMO_EMAIL },
    expiresAt: Date.now() + TOKEN_LIFETIME_MS,
  };
}