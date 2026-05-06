import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, requireAuth = true }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (requireAuth && !token) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return children;
}
