import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { schoolsApi } from "@/app/api/endpoints";
import { CreateSchoolDto } from "@/app/types";

export const useSchools = () => {
  return useQuery({
    queryKey: ["schools"],
    queryFn: () => schoolsApi.getSchools(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSchool = (id: string) => {
  return useQuery({
    queryKey: ["schools", id],
    queryFn: () => schoolsApi.getSchool(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateSchool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSchoolDto) => schoolsApi.createSchool(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "School created",
        description: "The school has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description: error.response?.data?.message || "Failed to create school",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateSchool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateSchoolDto>;
    }) => schoolsApi.updateSchool(id, data),
    onSuccess: (_, variables) => {
      // Show success toast
      toast({
        title: "School updated",
        description: "The school has been updated successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools", variables.id] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.response?.data?.message || "Failed to update school",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteSchool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => schoolsApi.deleteSchool(id),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "School deleted",
        description: "The school has been deleted successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion failed",
        description: error.response?.data?.message || "Failed to delete school",
        variant: "destructive",
      });
    },
  });
};
