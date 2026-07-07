import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function RegisterScreen() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please complete all fields.");
      return;
    }

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("invoiceai_token", response.data.token);
      navigate("/dashboard");
    } catch {
      setError("Registration failed. This email may already be registered.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>InvoiceAI</h1>
          <p>ByMaurica</p>
        </div>

        <h2>Create Account</h2>
        <p className="auth-subtitle">
          Start managing invoices, clients, and revenue.
        </p>

        <form onSubmit={handleRegister}>
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            Create Account
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <div className="auth-side">
        <h1>Build invoices. Track revenue. Get paid faster.</h1>
        <p>
          InvoiceAI combines client management, invoice tracking, AI descriptions,
          analytics, and branded PDF exports.
        </p>
      </div>
    </div>
  );
}