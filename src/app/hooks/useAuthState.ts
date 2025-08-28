import { useEffect } from "react";
import { useAuthStore } from "@/app/store/authStore";
import { authApi } from "@/app/api/endpoints";

export const useAuthState = () => {
  const { user, setUser, setTokens, clearAuth, setLoading } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      setLoading(true);

      try {
        // Check if we have tokens in localStorage
        const accessToken = localStorage.getItem("accessToken");
        const refreshToken = localStorage.getItem("refreshToken");

        if (accessToken && refreshToken) {
          // Set tokens in store
          setTokens(accessToken, refreshToken);

          // Get user profile
          const response = await authApi.getProfile();
          setUser(response.data);
        }
      } catch (error) {
        // If there's an error, clear auth state
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [setUser, setTokens, clearAuth, setLoading]);

  return {
    user,
    isAuthenticated: !!user,
    isLoading: useAuthStore((state) => state.isLoading),
  };
};
