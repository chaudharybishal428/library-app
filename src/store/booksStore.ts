import { create } from "zustand";
import {
  createBook,
  deleteBook,
  getBooks,
  updateBook,
} from "../services/booksService";
import type { Book, BookInput } from "../types/book";

type LoadStatus = "idle" | "loading" | "success" | "error";

interface BooksState {
  books: Book[];
  status: LoadStatus;
  error: string | null;
  fetchBooks: (force?: boolean) => Promise<void>;
  addBook: (input: BookInput) => Promise<Book>;
  editBook: (id: number, input: BookInput) => Promise<Book>;
  removeBook: (id: number) => Promise<void>;
}

// Server state lives here so every page sees the same books and the
// interface updates immediately after a create, update or delete.
export const useBooksStore = create<BooksState>((set, get) => ({
  books: [],
  status: "idle",
  error: null,

  fetchBooks: async (force = false) => {
    const { status } = get();
    if (!force && (status === "loading" || status === "success")) return;

    set({ status: "loading", error: null });
    try {
      const books = await getBooks();
      set({ books, status: "success" });
    } catch (err) {
      set({
        status: "error",
        error: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  },

  // The three actions below let errors propagate, so each screen can
  // show a message for its own operation.
  addBook: async (input) => {
    const created = await createBook(input);
    set({ books: [...get().books, created] });
    return created;
  },

  editBook: async (id, input) => {
    const updated = await updateBook(id, input);
    set({ books: get().books.map((b) => (b.id === id ? updated : b)) });
    return updated;
  },

  removeBook: async (id) => {
    await deleteBook(id);
    set({ books: get().books.filter((b) => b.id !== id) });
  },
}));