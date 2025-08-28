import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { useAuthStore } from "@/app/store/authStore";
import { authApi } from "@/app/api/endpoints";
import { LoginDto, RegisterDto, ChangePasswordDto } from "@/app/types";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setUser, setTokens } = useAuthStore();

  return useMutation({
    mutationFn: (data: LoginDto) => authApi.login(data),
    onSuccess: (response) => {
      const { accessToken, refreshToken } = response.data;

      // Store tokens in localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Update store
      setTokens(accessToken, refreshToken);

      // Show success toast
      toast({
        title: "Login successful",
        description: "You have been logged in successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description:
          error.response?.data?.message || "Invalid email or password",
        variant: "destructive",
      });
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterDto) => authApi.register(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Registration successful",
        description: "Your account has been created. Please login.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: any) => {
      toast({
        title: "Registration failed",
        description:
          error.response?.data?.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const { clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Clear tokens from localStorage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      // Update store
      clearAuth();

      // Show success toast
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: any) => {
      toast({
        title: "Logout failed",
        description: error.response?.data?.message || "Failed to logout",
        variant: "destructive",
      });
    },
  });
};

export const useChangePassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ChangePasswordDto) => authApi.changePassword(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Password changed",
        description: "Your password has been changed successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: any) => {
      toast({
        title: "Password change failed",
        description:
          error.response?.data?.message || "Failed to change password",
        variant: "destructive",
      });
    },
  });
};

export const useProfile = () => {
  const { setUser } = useAuthStore();

  return useQuery({
    queryKey: ["auth", "profile"],
    queryFn: () => authApi.getProfile(),
    onSuccess: (response) => {
      setUser(response.data);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
