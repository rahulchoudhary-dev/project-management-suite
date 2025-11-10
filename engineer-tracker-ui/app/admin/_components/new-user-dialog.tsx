'use client';

import dynamic from 'next/dynamic';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import NewUserForm from '@/app/admin/new-user-form';
import EditUserForm from './edit-user-form';

interface NewUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditMode?: boolean;
  user?: any;
}

export default function NewUserDialog({
  open,
  onOpenChange,
  isEditMode = false,
  user,
}: NewUserDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New User</DialogTitle>
        </DialogHeader>
        {!isEditMode ? (
          <NewUserForm onClose={() => onOpenChange(false)} />
        ) : (
          <EditUserForm user={user} onClose={() => onOpenChange(false)} />
        )}
      </DialogContent>
    </Dialog>
  );
}
