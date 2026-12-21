# Library Book Lending

A responsive single page application built with React and TypeScript for the
5COSC026W Advanced Client-Side Development coursework (University of
Westminster, 2026/27).

- **Student:** Bishal Chaudhary ([w2122053])
- **Domain:** Library Book Lending
- **Repository:** https://github.com/chaudharybishal428/library-app
- **Deployed application:** https://chaudharybishal428.github.io/library-app/

## Demo account

The login is simulated. Use:

- Email: `demo@library.com`
- Password: `demo1234`

## Setup and installation

Requirements: Node.js 20.19 or newer (developed on Node 26) and npm.

```bash
git clone https://github.com/chaudharybishal428/library-app.git
cd library-app
npm install
```

## Running the application

```bash
npm run dev       # start the development server (http://localhost:5173)
npm test          # run the unit and component tests once
npm run lint      # check the code with ESLint
npm run build     # type-check and create a production build in dist/
npm run preview   # serve the production build locally
```

## Implemented features

- **React and TypeScript:** functional components with typed props and state.
- **Routing (React Router, HashRouter):** shared layout, dynamic routes
  (`/books/:id`, `/books/:id/edit`), a protected route and a not-found page.
- **Data consumption:** books are fetched from `public/data/books.json`
  through a service layer (`src/services/booksService.ts`) that simulates
  network delay.
- **Loading, error and empty states:** spinner, friendly error messages with a
  retry button, and empty states for no books and no search matches.
- **CRUD:** create, read, update and delete books. Update forms are
  pre-populated, delete asks for confirmation and the interface updates
  immediately.
- **Forms and validation:** controlled inputs, field-level error messages,
  more than four validation rules (required fields, ISBN format, year range,
  due date for borrowed books) and a submit button that is disabled while the
  form is invalid.
- **Authentication (simulated):** login form with validation, a demo token,
  protected routes, token expiry after 30 minutes and logout.
- **State management:** local state with `useState`; global state with
  Zustand (auth store and books store).
- **Search, filter and sort** on the Books page.
- **Responsive design:** works at about 375px and 1280px.
- **Accessibility:** semantic HTML, labelled form fields, ARIA attributes,
  a skip link, visible focus styles and keyboard navigation.
- **Testing:** 36 tests with Vitest and React Testing Library.
- **Deployment:** GitHub Actions workflow publishes to GitHub Pages.

### Reusable components

`BookCard`, `BookFilters`, `BookForm`, `ConfirmDialog`, `EmptyState`,
`ErrorMessage`, `FormField`, `LoadingSpinner`, `ProtectedRoute` and
`SelectField`.

## Project structure

```
src/
  components/   reusable UI components
  pages/        route-level screens
  services/     data and authentication services
  store/        Zustand stores (auth, books)
  hooks/        custom hooks (useBooks)
  types/        TypeScript types
  utils/        validation rules and constants
  test/         test setup and fixtures
public/data/    books.json
```

## JSON data structure

`public/data/books.json` contains an object with a `books` array of 12 records:

```json
{
  "books": [
    {
      "id": 1,
      "title": "The Hobbit",
      "author": "J.R.R. Tolkien",
      "isbn": "9780000000001",
      "genre": "Fantasy",
      "publishedYear": 1937,
      "description": "A short description.",
      "status": "available",
      "dueDate": null
    }
  ]
}
```

| Field | Type | Notes |
|---|---|---|
| `id` | number | unique identifier |
| `title`, `author`, `description` | string | |
| `isbn` | string | placeholder values, not real ISBNs |
| `genre` | string | used for filtering |
| `publishedYear` | number | |
| `status` | `"available"` or `"borrowed"` | |
| `dueDate` | string or null | ISO date, only set when borrowed |

**Important:** create, update and delete change data in memory only. Static
hosting has no database, so changes are lost when the page is refreshed. The
Books page tells the user this.

## Testing

Tests use Vitest with React Testing Library and jsdom. Run them with
`npm test`. They cover validation rules, components (`BookCard`,
`ErrorMessage`, `ProtectedRoute`), the books service (fetch, errors, create,
update, delete), the auth store, the login form and the Books page (loading,
error, empty and filter states).

## Security notes

The authentication is a simulation for learning purposes. There is no server,
so the demo credentials are visible in the JavaScript bundle and the token is
never verified. The token is kept in `sessionStorage`, which is cleared when
the tab closes. Any script running on the page, for example through an XSS
bug or a compromised dependency, can read `sessionStorage`, so this is not
safe for a real application. A real system would use an `httpOnly` cookie set
by a server, which JavaScript cannot read, together with server-side checks.

## Screenshots

| | |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Books](docs/screenshots/books.png) |
| ![Books on mobile](docs/screenshots/books-mobile.png) | ![Book details](docs/screenshots/book-details.png) |
| ![Validation errors](docs/screenshots/login-errors.png) | ![Add book](docs/screenshots/add-book.png) |
| ![Delete confirmation](docs/screenshots/delete-dialog.png) | ![Tests passing](docs/screenshots/tests.png) |

## Reflection

[FILL IN: 250 to 400 words, written by you.]

## AI tool declaration

[FILL IN: what AI tools you used, for what, and roughly how much.]