import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { studentsApi } from "@/app/api/endpoints";
import { CreateStudentDto, UpdateStudentDto } from "@/app/types";

export const useStudents = (params: {
  schoolId: string;
  class?: string;
  stream?: string;
  status?: string;
}) => {
  return useQuery({
    queryKey: ["students", params],
    queryFn: () => studentsApi.getStudents(params),
    enabled: !!params.schoolId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useStudent = (id: string) => {
  return useQuery({
    queryKey: ["students", id],
    queryFn: () => studentsApi.getStudent(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useStudentByLin = (lin: string) => {
  return useQuery({
    queryKey: ["students", "lin", lin],
    queryFn: () => studentsApi.getStudentByLin(lin),
    enabled: !!lin,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStudentDto) => studentsApi.createStudent(data),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Student created",
        description: "The student has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description:
          error.response?.data?.message || "Failed to create student",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateStudentDto }) =>
      studentsApi.updateStudent(id, data),
    onSuccess: (_, variables) => {
      // Show success toast
      toast({
        title: "Student updated",
        description: "The student has been updated successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["students", variables.id] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description:
          error.response?.data?.message || "Failed to update student",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => studentsApi.deleteStudent(id),
    onSuccess: () => {
      // Show success toast
      toast({
        title: "Student deleted",
        description: "The student has been deleted successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion failed",
        description:
          error.response?.data?.message || "Failed to delete student",
        variant: "destructive",
      });
    },
  });
};
