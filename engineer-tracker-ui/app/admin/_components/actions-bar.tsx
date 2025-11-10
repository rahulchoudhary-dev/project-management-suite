'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { UserPlus, Settings } from 'lucide-react';
import { useState } from 'react';
import NewUserDialog from './new-user-dialog';
import NewProjectDialog from './new-project-dialog';
export default function ActionsBar({ refetchProjectData }: any) {
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);

  return (
    <>
      <div className="flex gap-3">
        <div>
          <Button
            onClick={() => setUserDialogOpen(true)}
            className="cursor-pointer flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <UserPlus className="w-4 h-4" />
            Add User
          </Button>
        </div>

        <div>
          <Button
            onClick={() => setProjectDialogOpen(true)}
            className="cursor-pointer flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            // variant="outline"
          >
            <Settings className="w-4 h-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Dialogs */}
      <NewUserDialog open={userDialogOpen} onOpenChange={setUserDialogOpen} />
      <NewProjectDialog
        open={projectDialogOpen}
        onOpenChange={setProjectDialogOpen}
        isEditMode={false}
        refetchProjectData={refetchProjectData}
      />
    </>
  );
}
