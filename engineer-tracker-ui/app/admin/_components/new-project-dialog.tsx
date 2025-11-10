'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import NewProjectForm from '../new-project-form';

interface NewProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditMode: boolean;
  selectedProject?: any;
  refetchProjectData?: any;
}

export default function NewProjectDialog({
  open,
  onOpenChange,
  isEditMode,
  selectedProject,
  refetchProjectData,
}: NewProjectDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <NewProjectForm
          isEditMode={isEditMode}
          onSuccess={() => onOpenChange(false)}
          onCancel={() => onOpenChange(false)}
          selectedProject={selectedProject}
          refetchProjectData={refetchProjectData}
        />
      </DialogContent>
    </Dialog>
  );
}
