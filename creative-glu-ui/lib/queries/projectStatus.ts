import { useQuery } from '@tanstack/react-query';
import apiClient from '../api-client';

export interface ProjectStatus {
  id: number;
  name: string;
  slug: string;
}

export function useProjectStatusesQuery() {
  return useQuery<ProjectStatus[]>({
    queryKey: ['project-statuses'],
    queryFn: async () => {
      const res = await apiClient.get<ProjectStatus[]>('/api/v1/project-statuses');
      return res.data;
    },
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}
