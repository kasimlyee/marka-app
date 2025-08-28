import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { paymentsApi } from "@/app/api/endpoints";
import { CreatePaymentDto, InitializePaymentDto } from "@/app/types";

export const usePayments = () => {
  return useQuery({
    queryKey: ["payments"],
    queryFn: () => paymentsApi.getPayments(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const usePayment = (id: string) => {
  return useQuery({
    queryKey: ["payments", id],
    queryFn: () => paymentsApi.getPayment(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePaymentDto) => paymentsApi.createPayment(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Payment created",
        description: "The payment has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description:
          error.response?.data?.message || "Failed to create payment",
        variant: "destructive",
      });
    },
  });
};

export const useInitializePayment = () => {
  return useMutation({
    mutationFn: (data: InitializePaymentDto) =>
      paymentsApi.initializePayment(data),
    onSuccess: (response) => {
      // Redirect to payment gateway
      if (response.data.authorization_url) {
        window.location.href = response.data.authorization_url;
      }
    },
    onError: (error: any) => {
      toast({
        title: "Payment initialization failed",
        description:
          error.response?.data?.message || "Failed to initialize payment",
        variant: "destructive",
      });
    },
  });
};

export const useVerifyPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reference: string) => paymentsApi.verifyPayment(reference),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Payment verified",
        description: "Your payment has been verified successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["subscriptions"] });
    },
    onError: (error: any) => {
      toast({
        title: "Verification failed",
        description:
          error.response?.data?.message || "Failed to verify payment",
        variant: "destructive",
      });
    },
  });
};
