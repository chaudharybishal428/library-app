import { beforeEach, describe, expect, it } from "vitest";
import { selectIsAuthenticated, useAuthStore } from "./authStore";

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
  sessionStorage.clear();
});

describe("auth store", () => {
  it("logs in with the demo account and stores a token", async () => {
    await useAuthStore.getState().login("demo@library.com", "demo1234");

    const state = useAuthStore.getState();
    expect(state.token).toMatch(/^demo-token-/);
    expect(state.user?.email).toBe("demo@library.com");
    expect(selectIsAuthenticated(state)).toBe(true);
  });

  it("rejects wrong credentials and stays logged out", async () => {
    await expect(
      useAuthStore.getState().login("demo@library.com", "wrongpass1"),
    ).rejects.toThrow("Incorrect email or password.");

    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });

  it("clears the token on logout", async () => {
    await useAuthStore.getState().login("demo@library.com", "demo1234");
    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.token).toBeNull();
    expect(selectIsAuthenticated(state)).toBe(false);
  });

  it("treats an expired token as not authenticated", () => {
    useAuthStore.setState({
      token: "old-token",
      user: { name: "Demo", email: "demo@library.com" },
      expiresAt: Date.now() - 1000,
    });

    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });
});