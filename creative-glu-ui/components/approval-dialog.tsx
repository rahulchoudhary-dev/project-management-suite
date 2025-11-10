'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle, XCircle } from 'lucide-react';
import { type Update, approveUpdate, rejectUpdate } from '@/lib/data';

interface ApprovalDialogProps {
  update: Update | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  action: 'approve' | 'reject';
}

export function ApprovalDialog({
  update,
  isOpen,
  onClose,
  onSuccess,
  action,
}: ApprovalDialogProps) {
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!update) return;

    setLoading(true);
    try {
      if (action === 'approve') {
        approveUpdate(update.id, notes);
      } else {
        rejectUpdate(update.id, notes);
      }

      onSuccess();
      onClose();
      setNotes('');
    } catch (error) {
      console.error('Failed to process update:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setNotes('');
  };

  if (!update) return null;

  const isApprove = action === 'approve';

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {isApprove ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
            {isApprove ? 'Approve Update' : 'Reject Update'}
          </DialogTitle>
          <DialogDescription>
            {isApprove
              ? 'This update will be approved and visible to clients.'
              : 'This update will be rejected and returned to the engineer.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">{update.featureTitle}</h4>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Engineer:</strong> {update.engineerName}
            </p>
            <p className="text-sm">{update.description}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">
              {isApprove ? 'Approval Notes (Optional)' : 'Rejection Reason'}
            </Label>
            <Textarea
              id="notes"
              placeholder={
                isApprove
                  ? 'Add any notes for the engineer or client...'
                  : 'Explain why this update needs revision...'
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="bg-input border-border resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || (!isApprove && !notes.trim())}
            className={isApprove ? '' : 'bg-destructive hover:bg-destructive/90'}
          >
            {loading ? 'Processing...' : isApprove ? 'Approve' : 'Reject'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
