'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getCurrentUser } from '@/lib/auth';
import { useCreateComment, useGetTicketComments } from '@/lib/queries/ticketComments';
import CommentItem from './comment-item';
import { useSuccessToast } from '@/hooks/use-toast';
import { CHAR_LIMIT } from '@/constants';

export default function TicketComments({ ticketId }: { ticketId: number | string }) {
  const user = getCurrentUser();
  const successToast = useSuccessToast();
  const userId = user?.id;

  const [comment, setComment] = useState('');

  const { data: comments, isLoading } = useGetTicketComments(Number(ticketId));
  const { mutate: createComment, status } = useCreateComment();
  const isPosting = status === 'pending';

  const chars = comment.length;
  const isLimitExceeded = chars > CHAR_LIMIT;

  const submitComment = () => {
    if (!comment.trim() || isLimitExceeded) return;
    createComment(
      { ticketId: Number(ticketId), content: comment, authorId: userId, parentId: null },
      {
        onSuccess: () => {
          setComment('');
          successToast('Comment created Successfully');
        },
      }
    );
  };

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-xl mb-2">Comments</h3>

      {/* Main Comment Input */}
      <div className="bg-muted/40 border rounded-xl p-4 flex flex-col gap-2">
        <Textarea
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={isPosting}
          className={`min-h-[60px] dark:border dark:border-gray-600 dark:bg-gray-800 ${
            isLimitExceeded ? 'border-red-500' : ''
          }`}
        />

        {/* ✅ Character Counter */}
        <div className="flex justify-between text-xs">
          <span
            className={`${isLimitExceeded ? 'text-red-500 font-semibold' : 'text-muted-foreground'}`}
          >
            {chars}/{CHAR_LIMIT} characters
          </span>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={submitComment}
            disabled={isPosting || !comment.trim() || isLimitExceeded}
            size="sm"
          >
            {isPosting ? 'Posting...' : 'Post Comment'}
          </Button>
        </div>
      </div>

      <div className="border-t pt-6 space-y-6">
        {isLoading && (
          <div className="space-y-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="animate-pulse bg-muted/30 rounded-xl h-16" />
            ))}
          </div>
        )}

        {!isLoading && comments?.length === 0 && (
          <p className="text-muted-foreground text-sm">No comments yet.</p>
        )}

        {comments?.map((c: any) => (
          <CommentItem key={c.id} comment={c} ticketId={ticketId} />
        ))}
      </div>
    </div>
  );
}
