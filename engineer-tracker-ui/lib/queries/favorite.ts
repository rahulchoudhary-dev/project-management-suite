import apiClient from '../api-client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const addToFavorite = async (feedId: number) => {
  const res = await apiClient.post('/api/v1/favorites', { feedId });
  return res.data;
};

export const getAllFavorites = async () => {
  const res = await apiClient.get('/api/v1/favorites');
  console.log('res', res);
  return res?.data?.result || [];
};

export const removeFavorite = async (feedId: number) => {
  const res = await apiClient.delete(`/api/v1/favorites/${feedId}`);
  return res.data;
};

export function useFavoriteFeeds() {
  return useQuery({
    queryKey: ['favorite-feeds'],
    queryFn: getAllFavorites,
    staleTime: 1000 * 60 * 10, // 10 min
  });
}

export function useAddFavorite() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (feedId: number) => addToFavorite(feedId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['favorite-feeds'] });
    },
  });
}

export function useRemoveFavorite() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (feedId: number) => removeFavorite(feedId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['favorite-feeds'] });
    },
  });
}
