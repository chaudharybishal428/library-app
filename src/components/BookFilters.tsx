export type SortOption = "title-asc" | "title-desc" | "year-newest" | "year-oldest";

interface BookFiltersProps {
  search: string;
  genre: string;
  sort: SortOption;
  genres: string[];
  onSearchChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onClear: () => void;
}

export default function BookFilters({
  search,
  genre,
  sort,
  genres,
  onSearchChange,
  onGenreChange,
  onSortChange,
  onClear,
}: BookFiltersProps) {
  return (
    <form
      className="filters"
      role="search"
      aria-label="Filter books"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="field">
        <label htmlFor="book-search">Search title or author</label>
        <input
          id="book-search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="book-genre">Genre</label>
        <select
          id="book-genre"
          value={genre}
          onChange={(e) => onGenreChange(e.target.value)}
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="book-sort">Sort by</label>
        <select
          id="book-sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
        >
          <option value="title-asc">Title (A to Z)</option>
          <option value="title-desc">Title (Z to A)</option>
          <option value="year-newest">Year (newest first)</option>
          <option value="year-oldest">Year (oldest first)</option>
        </select>
      </div>

      <button type="button" className="secondary" onClick={onClear}>
        Clear filters
      </button>
    </form>
  );
}