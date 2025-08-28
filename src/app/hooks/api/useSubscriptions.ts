import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { subscriptionsApi } from "@/app/api/endpoints";

export const useActiveSubscription = () => {
  return useQuery({
    queryKey: ["subscriptions", "active"],
    queryFn: () => subscriptionsApi.getActiveSubscription(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSubscriptionPrices = () => {
  return useQuery({
    queryKey: ["subscriptions", "prices"],
    queryFn: () => subscriptionsApi.getSubscriptionPrices(),
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
};

export const useActivateSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      paymentReference,
    }: {
      id: string;
      paymentReference: string;
    }) => subscriptionsApi.activateSubscription(id, paymentReference),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Subscription activated",
        description: "Your subscription has been activated successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["subscriptions"] });
    },
    onError: (error: any) => {
      toast({
        title: "Activation failed",
        description:
          error.response?.data?.message || "Failed to activate subscription",
        variant: "destructive",
      });
    },
  });
};
