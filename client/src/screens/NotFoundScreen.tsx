import { Link } from "react-router-dom";

export default function NotFoundScreen() {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1>404</h1>
      <p>Page not found.</p>

      <Link to="/dashboard">
        <button>Return Dashboard</button>
      </Link>
    </div>
  );
}