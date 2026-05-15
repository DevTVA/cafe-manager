import { Navigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

// roles: array of allowed roles, e.g. ["admin"] or ["admin","staff"]
export default function ProtectedRoute({ children, roles }) {
  const { user, token } = useAuthStore();

  if (!token) return <Navigate to="/login" replace />;
  if (!user)
    return (
      <div className="flex items-center justify-center h-screen text-gray-400">
        Đang tải...
      </div>
    );
  if (roles && !roles.includes(user.role))
    return <Navigate to="/unauthorized" replace />;

  return children;
}
