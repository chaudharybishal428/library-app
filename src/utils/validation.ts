import type { Book, BookInput, BookStatus } from "../types/book";

// ---------- Login ----------
export interface LoginErrors {
  email?: string;
  password?: string;
}

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {};

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;
}

// ---------- Book form ----------
// Forms work with strings, so the year is a string until submit.
export interface BookFormValues {
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedYear: string;
  description: string;
  status: BookStatus;
  dueDate: string;
}

export type BookErrors = Partial<Record<keyof BookFormValues, string>>;

export const EMPTY_BOOK_FORM: BookFormValues = {
  title: "",
  author: "",
  isbn: "",
  genre: "",
  publishedYear: "",
  description: "",
  status: "available",
  dueDate: "",
};

export function bookToFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    genre: book.genre,
    publishedYear: String(book.publishedYear),
    description: book.description,
    status: book.status,
    dueDate: book.dueDate ?? "",
  };
}

export function validateBook(values: BookFormValues): BookErrors {
  const errors: BookErrors = {};
  const currentYear = new Date().getFullYear();

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  } else if (values.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters.";
  }

  if (!values.author.trim()) {
    errors.author = "Author is required.";
  }

  const isbnDigits = values.isbn.replace(/[-\s]/g, "");
  if (!isbnDigits) {
    errors.isbn = "ISBN is required.";
  } else if (!/^(\d{10}|\d{13})$/.test(isbnDigits)) {
    errors.isbn = "ISBN must contain 10 or 13 digits.";
  }

  if (!values.genre) {
    errors.genre = "Choose a genre.";
  }

  const year = Number(values.publishedYear);
  if (!values.publishedYear.trim()) {
    errors.publishedYear = "Published year is required.";
  } else if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
    errors.publishedYear = `Enter a year between 1000 and ${currentYear}.`;
  }

  if (!values.description.trim()) {
    errors.description = "Description is required.";
  } else if (values.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  if (values.status === "borrowed" && !values.dueDate) {
    errors.dueDate = "A borrowed book needs a due date.";
  }

  return errors;
}

export function toBookInput(values: BookFormValues): BookInput {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    isbn: values.isbn.replace(/[-\s]/g, ""),
    genre: values.genre,
    publishedYear: Number(values.publishedYear),
    description: values.description.trim(),
    status: values.status,
    dueDate: values.status === "borrowed" ? values.dueDate : null,
  };
}