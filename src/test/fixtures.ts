import type { Book } from "../types/book";

export const availableBook: Book = {
  id: 1,
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  isbn: "9780000000001",
  genre: "Fantasy",
  publishedYear: 1937,
  description: "A hobbit joins a company of dwarves on a quest.",
  status: "available",
  dueDate: null,
};

export const borrowedBook: Book = {
  id: 2,
  title: "Dune",
  author: "Frank Herbert",
  isbn: "9780000000003",
  genre: "Science Fiction",
  publishedYear: 1965,
  description: "A young noble takes control of a desert planet.",
  status: "borrowed",
  dueDate: "2027-01-20",
};

export const sampleBooks: Book[] = [availableBook, borrowedBook];