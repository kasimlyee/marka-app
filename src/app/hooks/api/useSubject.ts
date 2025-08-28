import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { subjectsApi } from "@/app/api/endpoints";
import { CreateSubjectDto } from "@/app/types";

export const useSubjects = (examLevel: string) => {
  return useQuery({
    queryKey: ["subjects", examLevel],
    queryFn: () => subjectsApi.getSubjects({ examLevel }),
    enabled: !!examLevel,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSubject = (id: string) => {
  return useQuery({
    queryKey: ["subjects", id],
    queryFn: () => subjectsApi.getSubject(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSubjectByCode = (code: string) => {
  return useQuery({
    queryKey: ["subjects", "code", code],
    queryFn: () => subjectsApi.getSubjectByCode(code),
    enabled: !!code,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSubjectDto) => subjectsApi.createSubject(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Subject created",
        description: "The subject has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description:
          error.response?.data?.message || "Failed to create subject",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateSubjectDto>;
    }) => subjectsApi.updateSubject(id, data),
    onSuccess: (_, variables) => {
      // Show success toast
      toast({
        title: "Subject updated",
        description: "The subject has been updated successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      queryClient.invalidateQueries({ queryKey: ["subjects", variables.id] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description:
          error.response?.data?.message || "Failed to update subject",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subjectsApi.deleteSubject(id),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Subject deleted",
        description: "The subject has been deleted successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion failed",
        description:
          error.response?.data?.message || "Failed to delete subject",
        variant: "destructive",
      });
    },
  });
};

export const useSeedSubjects = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (examLevel: string) => subjectsApi.seedSubjects(examLevel),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Subjects seeded",
        description: "Default subjects have been added successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
    },
    onError: (error: any) => {
      toast({
        title: "Seeding failed",
        description: error.response?.data?.message || "Failed to seed subjects",
        variant: "destructive",
      });
    },
  });
};
