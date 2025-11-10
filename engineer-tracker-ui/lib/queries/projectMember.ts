import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export function useAddProjectMemberMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { projectId: number; userId: number; addedBy: number }) => {
      await apiClient.post('/api/v1/project-members', payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projectMembers'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}
