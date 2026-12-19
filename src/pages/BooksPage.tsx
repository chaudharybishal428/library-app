import { useBooks } from "../hooks/useBooks";
import BookCard from "../components/BookCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

export default function BooksPage() {
  const { books, loading, error, reload } = useBooks();

  return (
    <>
      <h1>Books</h1>
      <p className="muted">
        Note: changes you make are stored in memory only and are lost when the
        page is refreshed.
      </p>

      {loading && <LoadingSpinner label="Loading books..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && books.length === 0 && (
        <EmptyState
          title="No books found"
          message="The library has no books yet."
        />
      )}
      {!loading && !error && books.length > 0 && (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </>
  );
}