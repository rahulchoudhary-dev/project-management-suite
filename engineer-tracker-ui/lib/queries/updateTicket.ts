import { useMutation } from '@tanstack/react-query';
import apiClient from '../api-client';

export async function updateTicket(id: number, data: any) {
  const res = await apiClient.put(`/api/v1/tickets/${id}`, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
}

export function useUpdateTicket() {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => updateTicket(id, data),
  });
}
