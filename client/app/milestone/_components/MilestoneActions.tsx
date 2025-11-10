import React from 'react';
import { useDeleteMilestone } from '@/lib/queries/milestones';
import { Edit2, Trash2 } from 'lucide-react';
import ConfirmDeleteDialog from '@/components/ConfirmDeleteDialog';
import ActionButton from '@/components/ActionButton';

export function MilestoneActions({
  id,
  onEdit,
}: {
  id: number;
  onEdit?: any;
  setEditedData?: any;
}) {
  const [open, setOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const { mutate: deleteMutation, error } = useDeleteMilestone();

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      deleteMutation(id as any);
      setOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <ActionButton
        icon={<Edit2 className="w-3.5 h-3.5 text-green-600" />}
        onClick={() => onEdit()}
        tooltip="Edit Milestone"
      />

      <ActionButton
        icon={<Trash2 className="w-3.5 h-3.5 text-red-600" />}
        onClick={() => setOpen(true)}
        tooltip="Delete Milestone"
      />

      <ConfirmDeleteDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Milestone !"
        description="Are you sure you want to delete this milestone? This action cannot be undone."
        onConfirm={handleConfirm}
        loading={deleting}
        error={error?.message}
      />
    </div>
  );
}
