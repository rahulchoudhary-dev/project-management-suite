import { useQuery } from '@tanstack/react-query';
import apiClient from '../api-client';

export async function fetchDailyUpdates() {
  try {
    const response = await apiClient.get('/api/v1/feeds/daily');
    console.log('response', response);
    return response?.data || [];
  } catch (error: any) {
    throw new Error(error.response?.data?.error || error.message);
  }
}

export function useDailyUpdates() {
  return useQuery({
    queryKey: ['dailyUpdates'],
    queryFn: fetchDailyUpdates,
    refetchOnWindowFocus: false,
    retry: 0, // don't auto retry
    staleTime: Infinity, // data never becomes stale
    gcTime: Infinity, // do not garbage collect cached data
    networkMode: 'always', // prevents cancellation on tab change
  });
}
