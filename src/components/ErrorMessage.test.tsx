import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ErrorMessage from "./ErrorMessage";

describe("ErrorMessage", () => {
  it("shows the message with an alert role", () => {
    render(<ErrorMessage message="Could not load books." />);
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load books.");
  });

  it("calls onRetry when Try again is clicked", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ErrorMessage message="Failed" onRetry={onRetry} />);

    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("hides the retry button when no handler is given", () => {
    render(<ErrorMessage message="Failed" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});