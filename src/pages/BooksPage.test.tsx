import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import BooksPage from "./BooksPage";
import { getBooks } from "../services/booksService";
import { useBooksStore } from "../store/booksStore";
import { sampleBooks } from "../test/fixtures";

// The page is tested against a mocked service, so no real fetch happens
vi.mock("../services/booksService", () => ({
  getBooks: vi.fn(),
  getBookById: vi.fn(),
  createBook: vi.fn(),
  updateBook: vi.fn(),
  deleteBook: vi.fn(),
}));

const mockedGetBooks = vi.mocked(getBooks);

function renderPage() {
  render(
    <MemoryRouter>
      <BooksPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  useBooksStore.setState({ books: [], status: "idle", error: null });
});

describe("BooksPage", () => {
  it("shows a loading indicator and then the books", async () => {
    mockedGetBooks.mockResolvedValue(sampleBooks);
    renderPage();

    expect(screen.getByRole("status")).toHaveTextContent("Loading books...");
    expect(await screen.findByText("The Hobbit")).toBeInTheDocument();
    expect(screen.getByText("Dune")).toBeInTheDocument();
  });

  it("shows an error and recovers when Try again is clicked", async () => {
    const user = userEvent.setup();
    mockedGetBooks
      .mockRejectedValueOnce(new Error("Could not load books (HTTP 500)."))
      .mockResolvedValueOnce(sampleBooks);
    renderPage();

    expect(await screen.findByRole("alert")).toHaveTextContent("HTTP 500");

    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("The Hobbit")).toBeInTheDocument();
  });

  it("shows the empty state when there are no books", async () => {
    mockedGetBooks.mockResolvedValue([]);
    renderPage();

    expect(await screen.findByText("No books found")).toBeInTheDocument();
  });

  it("filters the list by search text and shows a no-match message", async () => {
    const user = userEvent.setup();
    mockedGetBooks.mockResolvedValue(sampleBooks);
    renderPage();
    await screen.findByText("The Hobbit");

    const search = screen.getByLabelText("Search title or author");

    await user.type(search, "dune");
    expect(screen.getByText("Dune")).toBeInTheDocument();
    expect(screen.queryByText("The Hobbit")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 2 books")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "zzzz");
    expect(screen.getByText("No matching books")).toBeInTheDocument();
  });
});