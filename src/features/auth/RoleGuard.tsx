import { type ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { type UserRole } from '@/types/auth';

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles: UserRole[];
  fallback?: ReactNode;
}

export const RoleGuard = ({ children, allowedRoles, fallback = null }: RoleGuardProps) => {
  const { user } = useAuth();
  
  const hasAccess = user?.roles.some(role => allowedRoles.includes(role));
  
  return hasAccess ? <>{children}</> : <>{fallback}</>;
};