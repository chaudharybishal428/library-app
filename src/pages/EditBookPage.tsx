import { Link, useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBooks } from "../hooks/useBooks";
import { useBooksStore } from "../store/booksStore";
import type { BookInput } from "../types/book";
import { bookToFormValues } from "../utils/validation";

export default function EditBookPage() {
  const { id } = useParams<{ id: string }>();
  const bookId = Number(id);
  const navigate = useNavigate();

  const { books, loading, error, reload } = useBooks();
  const editBook = useBooksStore((state) => state.editBook);

  if (!Number.isInteger(bookId)) {
    return <ErrorMessage message="That is not a valid book id." />;
  }
  if (loading) return <LoadingSpinner label="Loading book..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const book = books.find((b) => b.id === bookId);
  if (!book) {
    return (
      <>
        <ErrorMessage message={`Book ${bookId} was not found.`} />
        <p>
          <Link to="/books">← Back to books</Link>
        </p>
      </>
    );
  }

  async function handleSubmit(input: BookInput) {
    const updated = await editBook(bookId, input);
    navigate(`/books/${updated.id}`, {
      state: { notice: `"${updated.title}" was updated.` },
    });
  }

  return (
    <>
      <h1>Edit book</h1>
      <BookForm
        initialValues={bookToFormValues(book)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/books/${bookId}`)}
      />
    </>
  );
}