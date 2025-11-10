'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useGetMilestones } from '@/lib/queries/milestones';
import MilestonesModal from '@/components/MilestonesModal';
import MilestoneCard from '../../milestone/_components/MilestoneCard';
import { getCurrentUser } from '@/lib/auth';
import { useMyProjects } from '@/lib/queries/myProjects';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';

export default function MilestonesPage() {
  const user = getCurrentUser();
  const userId = user?.id;

  const { data: MyProjectList = [], isLoading: projectLoading } = useMyProjects(userId);

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (MyProjectList?.length > 0 && !selectedProjectId) {
      setSelectedProjectId(String(MyProjectList[0].id));
    }
  }, [MyProjectList, selectedProjectId]);

  const {
    data: milestones,
    isLoading: milestoneLoading,
    refetch,
  } = useGetMilestones(selectedProjectId ? Number(selectedProjectId) : undefined);

  const handleCreate = () => {
    refetch();
  };

  return (
    <div className="flex min-h-screen bg-background">
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-3">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">Project Milestones</h1>
          </div>

          <div className="flex gap-6">
            <div>
              <Select
                value={selectedProjectId || ''}
                onValueChange={(value) => setSelectedProjectId(value)}
              >
                <SelectTrigger className="bg-input dark:bg-white dark:hover:bg-gray-100 dark:text-black border-border w-[250px]">
                  <SelectValue placeholder="Select a project" />
                </SelectTrigger>
                <SelectContent>
                  {MyProjectList?.map((proj: any) => (
                    <SelectItem key={proj.id} value={String(proj.id)}>
                      {proj.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Button
                disabled={MyProjectList?.length == 0}
                onClick={() => setOpen(true)}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Milestone
              </Button>
            </div>
          </div>
        </div>
        {MyProjectList?.length === 0 && (
          <span className="font-semibold text-gray-700 text-center w-full">
            You are not a member of any project. Please <b>create a new project</b> to view or
            manage milestones.
          </span>
        )}

        {/* Milestones Section */}
        {milestoneLoading || projectLoading ? (
          <p className="text-muted-foreground mt-6">Loading milestones...</p>
        ) : milestones?.length === 0 ? (
          <div className="text-center text-muted-foreground mt-20">
            No milestones yet for this project. Click <b>“Add Milestone”</b> to create one.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            {milestones?.map((m: any) => (
              <MilestoneCard key={m.id} milestone={m} />
            ))}
          </div>
        )}

        {/* Add Milestone Modal */}
        <MilestonesModal
          open={open}
          onOpenChange={setOpen}
          projectId={selectedProjectId ? Number(selectedProjectId) : undefined}
          onCreate={handleCreate}
          isEditTrue={false}
        />
      </div>
    </div>
  );
}
