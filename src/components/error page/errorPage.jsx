import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();  // gets error thrown by loader/action or 404
  console.error(error);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>

      {/* Show error message if available */}
      <p style={{ color: "red" }}>
        <i>{error.statusText || error.message}</i>
      </p>

      {/* Back to home link */}
      <Link to="/">Go back</Link>
    </div>
  );
}
