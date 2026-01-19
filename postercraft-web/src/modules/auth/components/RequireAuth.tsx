import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const RequireAuth = () => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    // 重定向到登录页，并保存当前位置，以便登录后跳回
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
