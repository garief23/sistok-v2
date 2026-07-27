import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

// Wraps routes that require a logged-in user, and optionally restricts
// them to specific roles (RBAC). Renders <Outlet /> when used as a
// layout route, or `children` when wrapping a single element.
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">
        Memuat sesi...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ? children : <Outlet />;
}
