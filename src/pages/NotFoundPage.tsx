import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist.</p>
      <Link to="/">Back to home</Link>
    </>
  );
}