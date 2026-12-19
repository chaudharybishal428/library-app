import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectIsAuthenticated, useAuthStore } from "../store/authStore";

export default function Layout() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function skipToContent() {
    document.getElementById("main-content")?.focus();
  }

  return (
    <div className="app">
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to main content
      </button>

      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/books" end>
            Books
          </NavLink>
          {isAuthenticated && <NavLink to="/books/new">Add book</NavLink>}

          <span className="nav-spacer" />

          {isAuthenticated ? (
            <>
              <span className="nav-user">Signed in as {user?.name}</span>
              <button type="button" className="nav-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
        <Outlet />
      </main>

      <footer>
        <small>Library Book Lending, coursework project</small>
      </footer>
    </div>
  );
}