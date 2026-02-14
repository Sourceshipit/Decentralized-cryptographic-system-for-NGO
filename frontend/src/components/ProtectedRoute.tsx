import { Navigate } from "react-router";
import { isAuthenticated } from "../utils/auth";

export function ProtectedRoute({ element }: { element: React.ReactNode }) {
  return isAuthenticated() ? element : <Navigate to="/login" replace />;
}
