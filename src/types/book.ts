export type BookStatus = "available" | "borrowed";

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedYear: number;
  description: string;
  status: BookStatus;
  dueDate: string | null;
}

// What a form submits: a Book without an id (the service assigns the id)
export type BookInput = Omit<Book, "id">;