import axios from "axios";

/**
 * Central API connection for InvoiceAI.
 * All frontend requests to the Express backend go through this file.
 */
const API = axios.create({
  baseURL: "http://localhost:5000/api",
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