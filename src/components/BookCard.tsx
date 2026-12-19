import { Link } from "react-router-dom";
import type { Book } from "../types/book";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="muted">
        {book.author} · {book.publishedYear}
      </p>
      <p>
        <span className="badge">{book.genre}</span>{" "}
        <span className={`badge badge-${book.status}`}>
          {book.status === "available" ? "Available" : `Due ${book.dueDate}`}
        </span>
      </p>
    </article>
  );
}