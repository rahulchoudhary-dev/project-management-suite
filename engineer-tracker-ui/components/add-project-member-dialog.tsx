'use client';

import { useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUsersQuery } from '@/lib/queries/users';
import { useAddProjectMemberMutation } from '@/lib/queries/projectMember';
import { getCurrentUser } from '@/lib/auth';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';

export default function AddProjectMemberDialog({
  projectId,
  open,
  onOpenChange,
  onMemberAdded,
}: {
  projectId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMemberAdded?: () => void;
}) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const { data: usersData, isLoading } = useUsersQuery({
    q: debouncedSearch,
    limit: 100,
  });
  const addMemberMutation = useAddProjectMemberMutation();
  const currentUser = getCurrentUser();

  const handleAdd = () => {
    if (!selectedUserId || !projectId || !currentUser?.id) return;
    addMemberMutation.mutate(
      { projectId, userId: selectedUserId, addedBy: Number(currentUser.id) },
      {
        onSuccess: () => {
          successToast('Member added');
          onMemberAdded?.();
          onOpenChange(false);
          setSelectedUserId(null);
          setSearch('');
        },
        onError: (err: any) => {
          errorToast(`Failed to add member ${err?.response?.data?.error} || Unexpected error`);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl shadow-2xl bg-gradient-to-br from-primary/5 to-background/80 border-2 border-primary/20 dark:bg-gray-800">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary drop-shadow-lg">
            Add Project Member
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            placeholder="Search users by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-2 text-lg px-4 py-3 rounded-xl border-2 border-primary/30 focus:border-primary/60 shadow-sm"
          />
          <div className="max-h-72 overflow-y-auto border rounded-xl bg-background/80 shadow-inner">
            {isLoading ? (
              <div className="p-6 text-center text-muted-foreground animate-pulse">
                Loading users...
              </div>
            ) : usersData?.users?.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No users found.</div>
            ) : (
              usersData?.users?.map((user: any) => (
                <div
                  key={user.id}
                  className={`flex items-center gap-4 px-4 py-3 cursor-pointer transition-all duration-150 rounded-lg border-b hover:bg-primary/10 ${
                    selectedUserId === user.id
                      ? 'bg-primary/20 border-primary/30'
                      : 'border-transparent'
                  }`}
                  onClick={() => setSelectedUserId(user.id)}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shadow">
                    <span className="font-bold text-primary text-lg">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="font-semibold text-base text-foreground/90">{user.name}</span>
                    <span className="text-sm text-muted-foreground">{user.email}</span>
                  </div>
                  {user.role && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold shadow ${
                        user.role.slug === 'super-admin'
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                          : user.role.slug === 'engineer'
                            ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                            : 'bg-green-500/10 text-green-500 border border-green-500/20'
                      }`}
                    >
                      {user.role.name}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="px-6 py-2 text-white rounded-lg bg-red-500 hover:bg-red-500 hover:dark:bg-white dark:text-black cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              disabled={!selectedUserId || addMemberMutation.isPending}
              className="px-6 py-2 cursor-pointer rounded-lg bg-gradient-to-r from-primary to-primary/80 text-white font-bold shadow-lg hover:scale-105 transition-transform"
            >
              {addMemberMutation.isPending ? 'Adding...' : 'Add Member'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
