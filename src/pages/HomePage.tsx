import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      <h1>Welcome to the Library</h1>
      <p className="lead">
        Browse the collection, see which books are available and when borrowed
        titles are due back.
      </p>
      <p>
        <Link to="/books" className="button-link">
          Browse books
        </Link>
      </p>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading">What you can do</h2>
        <ul>
          <li>Search by title or author, filter by genre and sort the list.</li>
          <li>Open a book to read its description and lending status.</li>
          <li>
            Staff can <Link to="/login">log in</Link> to add, edit and delete
            books.
          </li>
        </ul>
      </section>
    </>
  );
}