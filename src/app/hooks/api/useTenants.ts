import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { tenantsApi } from "@/app/api/endpoints";
import { CreateTenantDto } from "@/app/types";

export const useTenants = () => {
  return useQuery({
    queryKey: ["tenants"],
    queryFn: () => tenantsApi.getTenants(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useTenant = (id: string) => {
  return useQuery({
    queryKey: ["tenants", id],
    queryFn: () => tenantsApi.getTenant(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateTenant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTenantDto) => tenantsApi.createTenant(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Tenant created",
        description: "The tenant has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description: error.response?.data?.message || "Failed to create tenant",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateTenant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateTenantDto>;
    }) => tenantsApi.updateTenant(id, data),
    onSuccess: (_, variables) => {
      // Show success toast
      toast({
        title: "Tenant updated",
        description: "The tenant has been updated successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      queryClient.invalidateQueries({ queryKey: ["tenants", variables.id] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.response?.data?.message || "Failed to update tenant",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteTenant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tenantsApi.deleteTenant(id),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Tenant deleted",
        description: "The tenant has been deleted successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion failed",
        description: error.response?.data?.message || "Failed to delete tenant",
        variant: "destructive",
      });
    },
  });
};
