import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getBookById } from "../services/booksService";
import type { Book } from "../types/book";

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const bookId = Number(id);
  const invalidId = !Number.isInteger(bookId);

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (invalidId) return;
    let cancelled = false;

    getBookById(bookId)
      .then((data) => {
        if (!cancelled) setBook(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [bookId, invalidId]);

  if (invalidId) return <ErrorMessage message="That is not a valid book id." />;
  if (loading) return <LoadingSpinner label="Loading book..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!book) return null;

  return (
    <article>
      <p>
        <Link to="/books">← Back to books</Link>
      </p>
      <h1>{book.title}</h1>
      <p className="muted">
        {book.author} · {book.publishedYear} · ISBN {book.isbn}
      </p>
      <p>
        <span className="badge">{book.genre}</span>{" "}
        <span className={`badge badge-${book.status}`}>
          {book.status === "available" ? "Available" : `Due ${book.dueDate}`}
        </span>
      </p>
      <p>{book.description}</p>
    </article>
  );
}