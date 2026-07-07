import axios from "axios";

/**
 * Central API connection for InvoiceAI.
 * Uses the deployed backend URL in production and localhost during development.
 */
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

/**
 * Adds the saved JWT token to protected backend requests.
 */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("invoiceai_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;