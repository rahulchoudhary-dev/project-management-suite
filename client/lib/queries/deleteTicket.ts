import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';

export async function deleteTicket(id: number | string) {
  if (!id) throw new Error('Ticket ID is required');
  const res = await apiClient.delete(`/api/v1/tickets/${id}`);
  return res.data || res;
}

export function useDeleteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => deleteTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}
