import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import BookCard from "./BookCard";
import type { Book } from "../types/book";
import { availableBook, borrowedBook } from "../test/fixtures";

function renderCard(book: Book) {
  render(
    <MemoryRouter>
      <BookCard book={book} />
    </MemoryRouter>,
  );
}

describe("BookCard", () => {
  it("shows the title, author and genre", () => {
    renderCard(availableBook);
    expect(screen.getByText("The Hobbit")).toBeInTheDocument();
    expect(screen.getByText(/J\.R\.R\. Tolkien/)).toBeInTheDocument();
    expect(screen.getByText("Fantasy")).toBeInTheDocument();
  });

  it("links to the book details page", () => {
    renderCard(availableBook);
    expect(screen.getByRole("link", { name: "The Hobbit" })).toHaveAttribute(
      "href",
      "/books/1",
    );
  });

  it("shows Available for an available book", () => {
    renderCard(availableBook);
    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("shows the due date for a borrowed book", () => {
    renderCard(borrowedBook);
    expect(screen.getByText("Due 2027-01-20")).toBeInTheDocument();
  });
});