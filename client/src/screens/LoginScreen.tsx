import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function LoginScreen() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("m.bellaphant@icloud.com");
  const [password, setPassword] = useState("Password123");
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("invoiceai_token", response.data.token);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Login failed");
    }
  }

  return (
    <div>
      <h1>InvoiceAI Login</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />

        <button type="submit">Login</button>

        {error && <p>{error}</p>}
      </form>
    </div>
  );
}