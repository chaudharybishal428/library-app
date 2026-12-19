import { useState, type FormEvent } from "react";
import ErrorMessage from "./ErrorMessage";
import FormField from "./FormField";
import SelectField from "./SelectField";
import type { BookInput, BookStatus } from "../types/book";
import { GENRES } from "../utils/constants";
import {
  toBookInput,
  validateBook,
  type BookFormValues,
} from "../utils/validation";

interface BookFormProps {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (input: BookInput) => Promise<void>;
  onCancel: () => void;
}

type Touched = Partial<Record<keyof BookFormValues, boolean>>;

const STATUS_OPTIONS = [
  { value: "available", label: "Available" },
  { value: "borrowed", label: "Borrowed" },
];

export default function BookForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: BookFormProps) {
  // Local state: only this form needs it
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [touched, setTouched] = useState<Touched>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateBook(values);
  const isValid = Object.keys(errors).length === 0;

  const setField = <K extends keyof BookFormValues>(
    key: K,
    value: BookFormValues[K],
  ) => setValues((v) => ({ ...v, [key]: value }));

  const touch = (key: keyof BookFormValues) =>
    setTouched((t) => ({ ...t, [key]: true }));

  // Show an error only after the person has visited the field (or tried to submit)
  const errorFor = (key: keyof BookFormValues) =>
    touched[key] ? errors[key] : undefined;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({
      title: true,
      author: true,
      isbn: true,
      genre: true,
      publishedYear: true,
      description: true,
      status: true,
      dueDate: true,
    });
    if (!isValid) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(toBookInput(values));
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not save the book.",
      );
      setSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="book-title"
        label="Title"
        value={values.title}
        onChange={(v) => setField("title", v)}
        onBlur={() => touch("title")}
        error={errorFor("title")}
      />
      <FormField
        id="book-author"
        label="Author"
        value={values.author}
        onChange={(v) => setField("author", v)}
        onBlur={() => touch("author")}
        error={errorFor("author")}
      />
      <FormField
        id="book-isbn"
        label="ISBN (10 or 13 digits)"
        value={values.isbn}
        onChange={(v) => setField("isbn", v)}
        onBlur={() => touch("isbn")}
        error={errorFor("isbn")}
      />
      <SelectField
        id="book-genre"
        label="Genre"
        placeholder="Choose a genre"
        value={values.genre}
        options={GENRES.map((g) => ({ value: g, label: g }))}
        onChange={(v) => setField("genre", v)}
        onBlur={() => touch("genre")}
        error={errorFor("genre")}
      />
      <FormField
        id="book-year"
        label="Published year"
        value={values.publishedYear}
        onChange={(v) => setField("publishedYear", v)}
        onBlur={() => touch("publishedYear")}
        error={errorFor("publishedYear")}
      />
      <FormField
        id="book-description"
        label="Description"
        multiline
        value={values.description}
        onChange={(v) => setField("description", v)}
        onBlur={() => touch("description")}
        error={errorFor("description")}
      />
      <SelectField
        id="book-status"
        label="Status"
        value={values.status}
        options={STATUS_OPTIONS}
        onChange={(v) => setField("status", v as BookStatus)}
      />
      {values.status === "borrowed" && (
        <FormField
          id="book-due-date"
          label="Due date"
          type="date"
          value={values.dueDate}
          onChange={(v) => setField("dueDate", v)}
          onBlur={() => touch("dueDate")}
          error={errorFor("dueDate")}
        />
      )}

      {submitError && <ErrorMessage message={submitError} />}

      <div className="form-actions">
        <button type="submit" disabled={!isValid || submitting}>
          {submitting ? "Saving..." : submitLabel}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}