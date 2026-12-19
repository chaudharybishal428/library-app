import { afterEach, describe, expect, it, vi } from "vitest";
import type { BookInput } from "../types/book";
import { sampleBooks } from "../test/fixtures";

// The service keeps its data in a module-level cache, so every test
// loads a fresh copy of the module to start from a clean state.
async function loadService() {
  vi.resetModules();
  return import("./booksService");
}

function mockFetchSuccess() {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: () => Promise.resolve({ books: structuredClone(sampleBooks) }),
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const newBookInput: BookInput = {
  title: "Neuromancer",
  author: "William Gibson",
  isbn: "9780000000004",
  genre: "Science Fiction",
  publishedYear: 1984,
  description: "A hacker takes one last job.",
  status: "available",
  dueDate: null,
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("booksService", () => {
  it("loads books from the JSON file", async () => {
    const fetchMock = mockFetchSuccess();
    const { getBooks } = await loadService();

    const books = await getBooks();

    expect(books).toHaveLength(2);
    expect(books[0].title).toBe("The Hobbit");
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("data/books.json"),
    );
  });

  it("throws a friendly error when the server responds with an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );
    const { getBooks } = await loadService();

    await expect(getBooks()).rejects.toThrow("HTTP 500");
  });

  it("throws a friendly error when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    const { getBooks } = await loadService();

    await expect(getBooks()).rejects.toThrow("Could not reach the server");
  });

  it("creates a book with the next id", async () => {
    mockFetchSuccess();
    const { createBook, getBooks } = await loadService();

    const created = await createBook(newBookInput);
    const all = await getBooks();

    expect(created.id).toBe(3);
    expect(all).toHaveLength(3);
  });

  it("updates an existing book", async () => {
    mockFetchSuccess();
    const { updateBook, getBookById } = await loadService();

    await updateBook(1, { ...newBookInput, title: "Changed title" });
    const book = await getBookById(1);

    expect(book.title).toBe("Changed title");
  });

  it("deletes a book and then cannot find it", async () => {
    mockFetchSuccess();
    const { deleteBook, getBooks, getBookById } = await loadService();

    await deleteBook(1);

    expect(await getBooks()).toHaveLength(1);
    await expect(getBookById(1)).rejects.toThrow("not found");
  });
});