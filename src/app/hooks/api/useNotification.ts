import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { notificationsApi } from "@/app/api/endpoints";

export const useNotifications = (params: {
  category: string;
  status: string;
}) => {
  return useQuery({
    queryKey: ["notifications", params],
    queryFn: () => notificationsApi.getNotifications(params),
    enabled: !!params.category && !!params.status,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useMarkAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description:
          error.response?.data?.message ||
          "Failed to mark notification as read",
        variant: "destructive",
      });
    },
  });
};
