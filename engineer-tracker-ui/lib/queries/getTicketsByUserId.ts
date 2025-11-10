import { apiClient } from '@/lib/api-client';
import { useQuery } from '@tanstack/react-query';

export async function getTicketsByUserId(pageData: any) {
  const res = await apiClient.get<any>(`/api/v1/tickets`, {
    params: { ...pageData },
  });
  return res;
}

export function useGetTicketsByUserId(pageData: any) {
  return useQuery({
    queryKey: ['tickets', pageData],
    queryFn: () => getTicketsByUserId(pageData),
    enabled: !!pageData?.userId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useGetPMTicketsByUserId(pageData: any) {
  return useQuery({
    queryKey: ['tickets', pageData],
    queryFn: () => getTicketsByUserId(pageData),
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}
