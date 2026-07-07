import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Prevents users from seeing private app screens unless they are logged in.
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem("invoiceai_token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}