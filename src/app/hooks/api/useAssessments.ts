import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/app/components/ui/use-toast";
import { assessmentsApi } from "@/app/api/endpoints";
import { CreateAssessmentDto } from "@/app/types";

export const useAssessments = (params: {
  studentId: string;
  examLevel: string;
  subjectId: string;
}) => {
  return useQuery({
    queryKey: ["assessments", params],
    queryFn: () => assessmentsApi.getAssessments(params),
    enabled: !!params.studentId && !!params.examLevel && !!params.subjectId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useStudentResults = (studentId: string, examLevel: string) => {
  return useQuery({
    queryKey: ["assessments", "results", studentId, examLevel],
    queryFn: () => assessmentsApi.getStudentResults(studentId, examLevel),
    enabled: !!studentId && !!examLevel,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateAssessment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAssessmentDto) =>
      assessmentsApi.createAssessment(data),
    onSuccess: (_, variables) => {
      // Show success toast
      toast({
        title: "Assessment created",
        description: "The assessment has been created successfully.",
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["assessments"] });
      queryClient.invalidateQueries({
        queryKey: [
          "assessments",
          "results",
          variables.studentId,
          variables.examLevel,
        ],
      });
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description:
          error.response?.data?.message || "Failed to create assessment",
        variant: "destructive",
      });
    },
  });
};
