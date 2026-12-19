import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import FormField from "../components/FormField";
import { selectIsAuthenticated, useAuthStore } from "../store/authStore";
import { validateLogin } from "../utils/validation";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/books";

  // Local state: only this form needs these values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const errors = validateLogin(email, password);
  const isValid = Object.keys(errors).length === 0;

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid) return;

    setSubmitting(true);
    setFormError(null);
    try {
      await login(email, password);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Login failed.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>Login</h1>
      <p className="muted">
        Demo account: <strong>demo@library.com</strong> / <strong>demo1234</strong>
      </p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={setEmail}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={touched.email ? errors.email : undefined}
        />
        <FormField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password ? errors.password : undefined}
        />

        {formError && (
          <p className="error-box" role="alert">
            {formError}
          </p>
        )}

        <button type="submit" disabled={!isValid || submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </>
  );
}