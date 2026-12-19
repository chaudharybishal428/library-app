import { useEffect } from "react";
import { useBooksStore } from "../store/booksStore";

export function useBooks() {
  const books = useBooksStore((state) => state.books);
  const status = useBooksStore((state) => state.status);
  const error = useBooksStore((state) => state.error);
  const fetchBooks = useBooksStore((state) => state.fetchBooks);

  useEffect(() => {
    if (status === "idle") void fetchBooks();
  }, [status, fetchBooks]);

  return {
    books,
    loading: status === "idle" || status === "loading",
    error,
    reload: () => void fetchBooks(true),
  };
}