import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export async function createComment(commentData: any) {
  const { ticketId } = commentData;

  const res = await apiClient.post(`/api/v1/comments/tickets/${ticketId}/comments`, commentData);

  return res.data;
}

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: (_, variables) => {
      // Invalidate queries for the specific ticket's comments
      queryClient.invalidateQueries({
        queryKey: ['ticket-comments', variables.ticketId],
      });
    },
    onError: (error: any) => {
      console.error('Comment creation failed:', error?.response?.data || error.message);
    },
  });
}

export async function GetTicketComments(ticketId: number) {
  const res = await apiClient.get(`/api/v1/comments/tickets/${ticketId}/comments`);
  return res.data;
}

export function useGetTicketComments(ticketId: number) {
  return useQuery({
    queryKey: ['ticket-comments', ticketId],
    queryFn: () => GetTicketComments(ticketId),
    enabled: !!ticketId, // runs only when ticketId exists
    staleTime: 1000 * 30, // cache for 30 seconds (optional)
  });
}

export async function updateComment(commentId: number, data: Partial<any>) {
  const res = await apiClient.patch(`/api/v1/ticket-comments/${commentId}`, data);
  return res.data;
}

export function useUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: number; data: Partial<any> }) =>
      updateComment(commentId, data),
    onSuccess: (_, variables) => {
      // Get the ticketId from the update data
      if (variables.data.ticketId) {
        queryClient.invalidateQueries({
          queryKey: ['ticket-comments', variables.data.ticketId],
        });
      }
    },
    onError: (error: any) => {
      console.error('Comment update failed:', error?.response?.data || error.message);
    },
  });
}

export async function deleteComment(commentId: number) {
  console.log('commentId', commentId);
  const res = await apiClient.delete(`/api/v1/comments/tickets-comments/${commentId}`);
  return res.data;
}

export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['ticket-comments'],
      });
    },
    onError: (error: any) => {
      console.error('Comment deletion failed:', error?.response?.data || error.message);
    },
  });
}
