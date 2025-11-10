import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export function useMyProjects(
  userId: any,
  params?: { page?: number; limit?: number; q?: string; status?: number }
) {
  return useQuery({
    queryKey: ['myprojects', userId, params],
    queryFn: async () => {
      const res = await apiClient.get(`/api/v1/project-members/user/${userId}/projects`, {
        params,
      });
      return res.data;
    },
    enabled: !!userId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}
