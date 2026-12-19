import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import LoginPage from "./LoginPage";
import { useAuthStore } from "../store/authStore";

function renderLogin() {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <LoginPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
  sessionStorage.clear();
});

describe("LoginPage", () => {
  it("disables the sign in button until the form is valid", async () => {
    const user = userEvent.setup();
    renderLogin();

    const button = screen.getByRole("button", { name: "Sign in" });
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText("Email"), "demo@library.com");
    await user.type(screen.getByLabelText("Password"), "demo1234");
    expect(button).toBeEnabled();
  });

  it("shows a field error after leaving an invalid email", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText("Email"), "abc");
    await user.tab();

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
  });

  it("shows an error message for wrong credentials", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText("Email"), "demo@library.com");
    await user.type(screen.getByLabelText("Password"), "wrongpass1");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    const alert = await screen.findByRole("alert", {}, { timeout: 3000 });
    expect(alert).toHaveTextContent("Incorrect email or password.");
  });
});