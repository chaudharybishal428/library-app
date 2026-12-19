import { describe, expect, it } from "vitest";
import {
  EMPTY_BOOK_FORM,
  toBookInput,
  validateBook,
  validateLogin,
  type BookFormValues,
} from "./validation";

describe("validateLogin", () => {
  it("requires an email and a password", () => {
    const errors = validateLogin("", "");
    expect(errors.email).toBe("Email is required.");
    expect(errors.password).toBe("Password is required.");
  });

  it("rejects an email with an invalid format", () => {
    const errors = validateLogin("not-an-email", "demo1234");
    expect(errors.email).toMatch(/valid email/i);
  });

  it("rejects a password shorter than 8 characters", () => {
    const errors = validateLogin("demo@library.com", "short");
    expect(errors.password).toMatch(/at least 8/i);
  });

  it("returns no errors for valid credentials", () => {
    expect(validateLogin("demo@library.com", "demo1234")).toEqual({});
  });
});

describe("validateBook", () => {
  const validValues: BookFormValues = {
    ...EMPTY_BOOK_FORM,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isbn: "9780000000001",
    genre: "Fantasy",
    publishedYear: "1937",
    description: "A hobbit joins a quest.",
  };

  it("accepts a valid book", () => {
    expect(validateBook(validValues)).toEqual({});
  });

  it("rejects an ISBN that is not 10 or 13 digits", () => {
    const errors = validateBook({ ...validValues, isbn: "12345" });
    expect(errors.isbn).toMatch(/10 or 13 digits/i);
  });

  it("rejects a published year in the future", () => {
    const nextYear = String(new Date().getFullYear() + 1);
    const errors = validateBook({ ...validValues, publishedYear: nextYear });
    expect(errors.publishedYear).toBeDefined();
  });

  it("requires a due date when the book is borrowed", () => {
    const errors = validateBook({ ...validValues, status: "borrowed" });
    expect(errors.dueDate).toMatch(/due date/i);
  });
});

describe("toBookInput", () => {
  it("converts the year to a number, cleans the ISBN and clears the due date for available books", () => {
    const input = toBookInput({
      ...EMPTY_BOOK_FORM,
      title: "  The Hobbit  ",
      author: "J.R.R. Tolkien",
      isbn: "978-0-00-000000-1",
      genre: "Fantasy",
      publishedYear: "1937",
      description: "A hobbit joins a quest.",
      dueDate: "2027-01-01",
    });
    expect(input.title).toBe("The Hobbit");
    expect(input.publishedYear).toBe(1937);
    expect(input.isbn).toBe("9780000000001");
    expect(input.dueDate).toBeNull();
  });
});