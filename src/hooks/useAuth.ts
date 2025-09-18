import { useEffect } from 'react';
import { authStore } from '@/store/authStore';

export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, error, ...actions } = authStore();

  useEffect(() => {
    // Check if token exists but user data is missing
    if (token && !user) {
      // Fetch user profile
      const fetchProfile = async () => {
        try {
          const { getProfile } = await import('@/features/auth/api');
          const profile = await getProfile();
          actions.setUser(profile);
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
          actions.logout();
        }
      };
      fetchProfile();
    }
  }, [token, user, actions]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    ...actions,
  };
};