'use client';

import { useState, memo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useCreateComment, useDeleteComment } from '@/lib/queries/ticketComments';
import { getCurrentUser } from '@/lib/auth';
import { timeAgo } from '@/utils/timeAgo';
import { Trash2 } from 'lucide-react';
import { useSuccessToast, useErrorToast } from '@/hooks/use-toast';
import ConfirmDeleteDialog from './ConfirmDeleteDialog';
import { CHAR_LIMIT } from '@/constants';

function Avatar({ name, src }: { name?: string; src?: string }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name || 'avatar'}
        width={32}
        height={32}
        className="w-8 h-8 rounded-full object-cover"
      />
    );
  }

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
      {initials}
    </div>
  );
}

function Comment({ comment, ticketId }: any) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const user = getCurrentUser();
  const userId = user?.id;

  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [openDelete, setOpenDelete] = useState(false);

  const [showReplies, setShowReplies] = useState(false);
  const repliesCount = comment.replies?.length || 0;

  const { mutate: createComment, status } = useCreateComment();
  const replying = status === 'pending';

  const chars = replyText.length;
  const isLimitExceeded = chars > CHAR_LIMIT;
  const {
    mutate: deleteCommentMutate,
    status: deleteStatus,
    error: deleteError,
  } = useDeleteComment();

  const submitReply = () => {
    if (!replyText.trim()) return;
    createComment(
      {
        ticketId: Number(ticketId),
        content: replyText,
        authorId: userId,
        parentId: comment.id,
      },
      {
        onSuccess: () => {
          setReplyText('');
          setShowReply(false);
        },
      }
    );
  };

  const handleDeleteConfirm = () => {
    deleteCommentMutate(comment.id, {
      onSuccess: () => {
        setOpenDelete(false);
        successToast('Comment deleted');
      },
      onError: () => {
        errorToast(deleteError?.message || 'Failed to delete comment');
      },
    });
  };

  const isDeleting = deleteStatus === 'pending';

  return (
    <>
      <div className="mt-4">
        <div className="border rounded-xl p-4 bg-background shadow-sm">
          <div className="flex items-center gap-3">
            <Avatar name={comment.author?.name} />

            <div className="flex-1">
              <span className="font-semibold">{comment.author?.name}</span>
              <span className="ml-2 text-xs text-muted-foreground">
                {timeAgo(comment.createdAt)}
              </span>
            </div>

            <Button
              className="cursor-pointer hover:underline"
              variant="ghost"
              size="sm"
              onClick={() => setShowReply(!showReply)}
            >
              {showReply ? 'Cancel' : 'Reply'}
            </Button>

            {userId === comment.authorId && (
              <Button
                className="cursor-pointer"
                variant="ghost"
                size="sm"
                onClick={() => setOpenDelete(true)}
              >
                <Trash2 className="text-red-500" size={16} />
              </Button>
            )}
          </div>

          <p className="text-[14px] ml-11 mt-2 whitespace-pre-line">{comment.content}</p>

          {showReply && (
            <div className="ml-11 mt-3 space-y-2">
              <Textarea
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className={`min-h-[60px] dark:border dark:border-gray-600 dark:bg-gray-800 ${
                  isLimitExceeded ? 'border-red-500' : ''
                }`}
              />
              <div className="flex justify-between text-xs">
                <span
                  className={`${isLimitExceeded ? 'text-red-500 font-semibold' : 'text-muted-foreground'}`}
                >
                  {chars}/{CHAR_LIMIT} characters
                </span>
              </div>
              <Button
                className="cursor-pointer"
                disabled={!replyText.trim() || replying || isLimitExceeded}
                onClick={submitReply}
                size="sm"
              >
                {replying ? 'Posting...' : 'Reply'}
              </Button>
            </div>
          )}
        </div>

        {repliesCount > 0 && (
          <div className="ml-10 pl-4 mt-2 space-y-2">
            {!showReplies ? (
              <button
                className="text-sm text-muted-foreground hover:underline cursor-pointer"
                onClick={() => setShowReplies(true)}
              >
                View replies ({repliesCount})
              </button>
            ) : (
              <>
                <button
                  className="text-sm text-muted-foreground hover:underline mb-2 cursor-pointer"
                  onClick={() => setShowReplies(false)}
                >
                  Hide replies
                </button>

                <div className="border-l pl-4 space-y-3">
                  {comment.replies.map((child: any) => (
                    <MemoComment key={child.id} comment={child} ticketId={ticketId} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <ConfirmDeleteDialog
        onConfirm={handleDeleteConfirm}
        onOpenChange={setOpenDelete}
        open={openDelete}
        description="Are you sure you want to delete this comment? This action will also remove all its replies."
        loading={isDeleting}
        title="Delete Comment"
        error={deleteError?.message}
      />
    </>
  );
}

const MemoComment = memo(Comment);
export default MemoComment;
