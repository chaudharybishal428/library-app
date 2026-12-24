# Library Book Lending

A responsive single page application built with React and TypeScript for the
5COSC026W Advanced Client-Side Development coursework (University of
Westminster, 2026/27).

- **Student:** Bishal Chaudhary (w2122053)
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

I built a Library Book Lending single page application with React and TypeScript. I chose this domain because it has a clear record to manage, a book, and a natural workflow where books are either available or borrowed. Users can browse, search, filter and sort the collection, and a logged-in librarian can add, edit and delete books.

Most of my challenges were about structure and configuration rather than components. I repeatedly created files in the wrong folder, which broke imports until I learned to check file locations from the terminal. Deploying to GitHub Pages needed a Vite base path of /library-app/, and I used HashRouter so refreshing a route does not return a 404 on static hosting. My deployment workflow did not run at first because the file had never been committed, which taught me to check git status. I also found that the dev server returns an HTML page for a missing file, so parsing failed, and I added clearer error messages for failed requests and unreadable data.

I learned to separate concerns: a service layer for data, Zustand stores for shared state, and local useState for form fields and filters. I also learned to validate forms with field-level messages, protect routes, write tests with Vitest and React Testing Library, and automate deployment with GitHub Actions.

With more time I would add real persistence, pagination, a borrow and return workflow linked to users, and end-to-end tests. I would also test accessibility with a screen reader.

I used Claude as a step-by-step tutor and code generator, as declared below. It helped me move faster, but I still had to run, debug and understand the results myself.

The login token is stored in sessionStorage, which is cleared when the tab closes. Its weakness is that any script on the page, for example through an XSS vulnerability or a compromised package, can read it. A safer design would use an httpOnly cookie set by a real server. Because the authentication here is simulated, the demo password is also visible in the code, so it demonstrates the flow without providing real security.

## AI tool declaration

I used **Claude (Anthropic)** as a step-by-step tutor throughout this
project. It was used to:

- suggest the project structure, TypeScript types and service layer;
- generate first drafts of components, hooks, Zustand stores, form
  validation, tests, CSS and the GitHub Actions workflow;
- generate the sample book data in `public/data/books.json`;
- draft the README structure and a draft of the reflection, which I reviewed
  and edited;
- help debug errors (wrong file locations, the Vite base path, test failures).

Claude influenced roughly 20% of the submitted code. I typed or pasted the
code myself, ran it, tested it in the browser, fixed problems and took the
screenshots for the evidence.

I chose the project domain, set up and debugged the development environment,
tested every feature in the browser, deployed the site, and produced the
evidence. I can explain the code I have submitted.