import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { type UserRole } from '@/types/auth';
import { Loader2 } from 'lucide-react';

interface RoleRouteProps {
  children: ReactNode;
  requiredRoles: UserRole[];
  fallback?: string;
}

export const RoleRoute = ({ children, requiredRoles, fallback = '/unauthorized' }: RoleRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has any of the required roles
  const hasRequiredRole = user?.roles.some(role => requiredRoles.includes(role));

  if (!hasRequiredRole) {
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
};