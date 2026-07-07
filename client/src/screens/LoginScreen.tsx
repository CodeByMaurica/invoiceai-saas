import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function LoginScreen() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("m.bellaphant@icloud.com");
  const [password, setPassword] = useState("Password123");
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("/auth/login", { email, password });

      localStorage.setItem("invoiceai_token", response.data.token);
      navigate("/dashboard");
    } catch {
      setError("Login failed. Please check your email and password.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>InvoiceAI</h1>
          <p>Smart invoicing. Faster payments.</p>
        </div>

        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to manage your invoices and clients.</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don&apos;t have an account? <Link to="/register">Create one</Link>
        </p>
      </div>

      <div className="auth-side">
        <h1>Invoice smarter with AI.</h1>
        <p>
          Create clients, generate invoices, track revenue, and export branded PDFs
          from one professional dashboard.
        </p>
      </div>
    </div>
  );
}