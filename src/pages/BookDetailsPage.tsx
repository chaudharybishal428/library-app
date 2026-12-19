import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ConfirmDialog from "../components/ConfirmDialog";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBooks } from "../hooks/useBooks";
import { selectIsAuthenticated, useAuthStore } from "../store/authStore";
import { useBooksStore } from "../store/booksStore";

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const bookId = Number(id);
  const navigate = useNavigate();

  const { books, loading, error, reload } = useBooks();
  const removeBook = useBooksStore((state) => state.removeBook);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  // Local UI state: only this page cares about the dialog
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (!Number.isInteger(bookId)) {
    return <ErrorMessage message="That is not a valid book id." />;
  }
  if (loading) return <LoadingSpinner label="Loading book..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const book = books.find((b) => b.id === bookId);
  if (!book) {
    // Right after a delete the book is already gone while we navigate away
    if (deleting) return <LoadingSpinner label="Deleting..." />;
    return (
      <>
        <ErrorMessage message={`Book ${bookId} was not found.`} />
        <p>
          <Link to="/books">← Back to books</Link>
        </p>
      </>
    );
  }

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await removeBook(book.id);
      navigate("/books", {
        state: { notice: `"${book.title}" was deleted.` },
      });
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Could not delete the book.",
      );
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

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

      {deleteError && <ErrorMessage message={deleteError} />}

      {isAuthenticated && (
        <div className="actions">
          <Link to={`/books/${book.id}/edit`} className="button-link">
            Edit
          </Link>
          <button
            type="button"
            className="danger"
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </button>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this book?"
        message={`"${book.title}" will be removed from the library. This cannot be undone.`}
        confirmLabel="Delete book"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  );
}