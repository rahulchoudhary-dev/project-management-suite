import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export interface Role {
  id: number;
  name: string;
  description?: string;
}

export function useRolesQuery() {
  return useQuery({
    queryKey: ['roles'],
    queryFn: async (): Promise<Role[]> => {
      const res = await apiClient.get('api/v1/roles');
      return res.data;
    },
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}
