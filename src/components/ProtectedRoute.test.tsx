import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import ProtectedRoute from "./ProtectedRoute";
import { useAuthStore } from "../store/authStore";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/secret" element={<p>Secret content</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
});

describe("ProtectedRoute", () => {
  it("redirects to the login page when logged out", () => {
    renderAt("/secret");
    expect(screen.getByText("Login page")).toBeInTheDocument();
    expect(screen.queryByText("Secret content")).not.toBeInTheDocument();
  });

  it("shows the page when logged in", () => {
    useAuthStore.setState({
      token: "demo-token",
      user: { name: "Demo", email: "demo@library.com" },
      expiresAt: Date.now() + 60_000,
    });
    renderAt("/secret");
    expect(screen.getByText("Secret content")).toBeInTheDocument();
  });

  it("redirects when the token has expired", () => {
    useAuthStore.setState({
      token: "demo-token",
      user: { name: "Demo", email: "demo@library.com" },
      expiresAt: Date.now() - 1000,
    });
    renderAt("/secret");
    expect(screen.getByText("Login page")).toBeInTheDocument();
  });
});