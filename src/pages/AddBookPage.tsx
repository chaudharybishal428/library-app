import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { useBooksStore } from "../store/booksStore";
import type { BookInput } from "../types/book";
import { EMPTY_BOOK_FORM } from "../utils/validation";

export default function AddBookPage() {
  const addBook = useBooksStore((state) => state.addBook);
  const navigate = useNavigate();

  async function handleSubmit(input: BookInput) {
    const created = await addBook(input);
    navigate(`/books/${created.id}`, {
      state: { notice: `"${created.title}" was added.` },
    });
  }

  return (
    <>
      <h1>Add a book</h1>
      <BookForm
        initialValues={EMPTY_BOOK_FORM}
        submitLabel="Add book"
        onSubmit={handleSubmit}
        onCancel={() => navigate("/books")}
      />
    </>
  );
}