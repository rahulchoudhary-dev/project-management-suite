import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export function useGetMilestones(projectId?: string | number | null) {
  return useQuery({
    queryKey: ['milestones', projectId],
    queryFn: async () => {
      if (!projectId) return [];
      const res = await apiClient.get(`/api/v1/projects/${projectId}/milestones`);
      return res.data || res;
    },
    enabled: !!projectId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateMilestone(projectId?: string | number | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: any) => {
      if (!projectId) throw new Error('Project ID is required');
      const res = await apiClient.post(`/api/v1/projects/${projectId}/milestones`, payload);
      return res.data || res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['milestones', projectId] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useDeleteMilestone() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (milestoneId: string | number) => {
      if (!milestoneId) throw new Error('Milestone ID is required');
      await apiClient.delete(`/api/v1/milestones/${milestoneId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['milestones'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useUpdateMilestone(projectId?: string | number | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string | number; payload: any }) => {
      if (!id) throw new Error('Milestone ID is required');
      const res = await apiClient.patch(`/api/v1/milestones/${id}`, payload);
      return res.data || res;
    },
    onSuccess: () => {
      if (projectId) {
        queryClient.invalidateQueries({ queryKey: ['milestones'] });
      } else {
        queryClient.invalidateQueries({ queryKey: ['milestones'] });
      }
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}
