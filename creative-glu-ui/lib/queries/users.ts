import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export function useDeleteUserMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number | string) => {
      await apiClient.delete(`/api/v1/users/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  roleId?: number;
  status?: 'active' | 'inactive';
}

export function useUsersQuery(pageData?: {
  page?: number;
  limit?: number;
  q?: string;
  role?: number;
}) {
  const { page = 1, limit = 10, q = '', role } = pageData || {};

  return useQuery({
    queryKey: ['users', { page, limit, q, role }],
    queryFn: async () => {
      const res = await apiClient.get('/api/v1/users', {
        params: { page, limit, q, role },
      });
      return res?.data;
    },
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useCreateUserMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateUserInput) => {
      const res = await apiClient.post('/api/v1/users', payload);
      return res.data?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

export function useUpdateUserMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: any) => {
      const res = await apiClient.patch(`/api/v1/users/${id}`, payload);
      return res.data?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
