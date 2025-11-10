import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export function useUpdateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { id: number; [key: string]: any }) => {
      const { id, ...data } = payload;
      await apiClient.patch(`/api/v1/projects/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  createdBy?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}

export interface PageData {
  page: number;
  limit: number;
  q?: string;
  status?: number;
}

export function useProjectsQuery(pageData: PageData) {
  return useQuery({
    queryKey: ['projects', pageData],
    queryFn: async () => {
      const { page, limit, q, status } = pageData;
      const params: Record<string, any> = { page, limit, q, status };

      const res = await apiClient.get('/api/v1/projects', { params });
      return res;
    },
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useCreateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: any) => {
      const res = await apiClient.post('/api/v1/projects', payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (projectId: number) => {
      await apiClient.delete(`/api/v1/projects/${projectId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}
export function useProjectMembersQuery(projectId: string | number) {
  return useQuery({
    queryKey: ['projectMembers', projectId],
    queryFn: async () => {
      if (!projectId) return [];

      const res = await apiClient.get(`/api/v1/projects/${projectId}/project_mambers`);
      return res.data;
    },
    enabled: !!projectId,
  });
}
