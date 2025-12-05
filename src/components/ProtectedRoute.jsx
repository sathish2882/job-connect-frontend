import { Navigate } from "react-router-dom";
import { isLoggedIn, getUserRole } from "../utils/auth";

export default function ProtectedRoute({ children, allow }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" />;
  }

  if (allow && !allow.includes(getUserRole())) {
    return <Navigate to="/login" />;
  }

  return children;
}
