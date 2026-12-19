import type { Book, BookInput } from "../types/book";

// The JSON path lives in exactly one place. BASE_URL makes it work on GitHub Pages.
const BOOKS_URL = `${import.meta.env.BASE_URL}data/books-x.json`;
const DELAY_MS = 400;

interface BooksFile {
  books: Book[];
}

// In-memory copy of the "server" data. Changes last until the page is refreshed.
let cache: Book[] | null = null;

const delay = (ms: number = DELAY_MS): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function loadBooks(): Promise<Book[]> {
  if (cache) return cache;

  let response: Response;
  try {
    response = await fetch(BOOKS_URL);
  } catch {
    throw new Error("Could not reach the server. Please check your connection.");
  }

  if (!response.ok) {
    throw new Error(`Could not load books (HTTP ${response.status}).`);
  }

  let data: BooksFile;
  try {
    data = (await response.json()) as BooksFile;
  } catch {
    throw new Error("The books data file could not be read.");
  }

  cache = data.books;
  return cache;
}

export async function getBooks(): Promise<Book[]> {
  await delay();
  const books = await loadBooks();
  return [...books];
}

export async function getBookById(id: number): Promise<Book> {
  await delay();
  const books = await loadBooks();
  const book = books.find((b) => b.id === id);
  if (!book) throw new Error(`Book ${id} was not found.`);
  return { ...book };
}

export async function createBook(input: BookInput): Promise<Book> {
  await delay();
  const books = await loadBooks();
  const nextId = books.reduce((max, b) => Math.max(max, b.id), 0) + 1;
  const newBook: Book = { ...input, id: nextId };
  cache = [...books, newBook];
  return newBook;
}

export async function updateBook(id: number, changes: BookInput): Promise<Book> {
  await delay();
  const books = await loadBooks();
  if (!books.some((b) => b.id === id)) throw new Error(`Book ${id} was not found.`);
  const updated: Book = { ...changes, id };
  cache = books.map((b) => (b.id === id ? updated : b));
  return updated;
}

export async function deleteBook(id: number): Promise<void> {
  await delay();
  const books = await loadBooks();
  if (!books.some((b) => b.id === id)) throw new Error(`Book ${id} was not found.`);
  cache = books.filter((b) => b.id !== id);
}