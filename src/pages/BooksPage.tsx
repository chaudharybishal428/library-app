import { useMemo, useState } from "react";
import { useBooks } from "../hooks/useBooks";
import BookCard from "../components/BookCard";
import BookFilters, { type SortOption } from "../components/BookFilters";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

export default function BooksPage() {
  const { books, loading, error, reload } = useBooks();

  // Local UI state: only this page cares about these values
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState<SortOption>("title-asc");

  const genres = useMemo(
    () => [...new Set(books.map((b) => b.genre))].sort(),
    [books],
  );

  const visibleBooks = useMemo(() => {
    const term = search.trim().toLowerCase();

    const filtered = books.filter((b) => {
      const matchesSearch =
        term === "" ||
        b.title.toLowerCase().includes(term) ||
        b.author.toLowerCase().includes(term);
      const matchesGenre = genre === "" || b.genre === genre;
      return matchesSearch && matchesGenre;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "year-newest":
          return b.publishedYear - a.publishedYear;
        case "year-oldest":
          return a.publishedYear - b.publishedYear;
        default:
          return a.title.localeCompare(b.title);
      }
    });
  }, [books, search, genre, sort]);

  const clearFilters = () => {
    setSearch("");
    setGenre("");
    setSort("title-asc");
  };

  const showList = !loading && !error;

  return (
    <>
      <h1>Books</h1>
      <p className="muted">
        Note: changes you make are stored in memory only and are lost when the
        page is refreshed.
      </p>

      {loading && <LoadingSpinner label="Loading books..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}

      {showList && books.length === 0 && (
        <EmptyState
          title="No books found"
          message="The library has no books yet."
        />
      )}

      {showList && books.length > 0 && (
        <>
          <BookFilters
            search={search}
            genre={genre}
            sort={sort}
            genres={genres}
            onSearchChange={setSearch}
            onGenreChange={setGenre}
            onSortChange={setSort}
            onClear={clearFilters}
          />

          <p className="muted" aria-live="polite">
            Showing {visibleBooks.length} of {books.length} books
          </p>

          {visibleBooks.length === 0 ? (
            <EmptyState
              title="No matching books"
              message="Try a different search or clear the filters."
            />
          ) : (
            <div className="book-grid">
              {visibleBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}