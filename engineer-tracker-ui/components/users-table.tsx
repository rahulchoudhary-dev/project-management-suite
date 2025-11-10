'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Edit, Trash2, User, Shield, BarChart3, Loader2 } from 'lucide-react';

import { useDeleteUserMutation } from '@/lib/queries/users';
import NewUserDialog from '@/app/admin/_components/new-user-dialog';
import { format } from 'date-fns';
import { UsersFilters } from '@/app/admin/_components/users-filters';
import { useRolesQuery } from '@/lib/queries/roles';
import ActionsBar from '@/app/admin/_components/actions-bar';
import { useSuccessToast } from '@/hooks/use-toast';
import ConfirmDeleteDialog from './ConfirmDeleteDialog';

interface UsersTableProps {
  users?: any;
  onUserUpdated: () => void;
  loading?: boolean;
  error?: any;
  pageData?: any;
  setPageData?: any;
}

const roleConfig = {
  engineer: {
    label: 'Engineer',
    icon: User,
    className: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  },
  'project-manager': {
    label: 'Project Manager',
    icon: BarChart3,
    className: 'bg-green-500/10 text-green-500 border-green-500/20',
  },

  'super-admin': {
    label: 'Super Admin',
    icon: Shield,
    className: 'bg-red-500/10 text-red-500 border-red-500/20',
  },
};

export function UsersTable({
  users,
  onUserUpdated,
  loading = false,
  error = null,
  pageData,
  setPageData,
}: UsersTableProps) {
  const { data: roles } = useRolesQuery();
  const successToast = useSuccessToast();
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<any | null>(null);
  const { mutate: deleteUserMutation, isPending, error: deleteUserError } = useDeleteUserMutation();
  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setDialogOpen(true);
  };

  const handleDelete = (user: any) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!userToDelete) return;
    deleteUserMutation(userToDelete.id, {
      onSuccess: () => {
        successToast('User deleted');
        onUserUpdated();
        setDeleteDialogOpen(false);
        setUserToDelete(null);
      },
    });
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedUser(null);
  };

  return (
    <>
      <Card className="border-border w-full dark:bg-gray-800">
        <div className="flex items-center justify-between p-2">
          <CardHeader className="w-full">
            <CardTitle>User Management</CardTitle>
            <CardDescription>Manage user accounts and role permissions</CardDescription>
          </CardHeader>
          <div>
            <UsersFilters
              q={pageData.q}
              role={pageData.role}
              roles={roles}
              onSearchChange={(q) => setPageData((pd: any) => ({ ...pd, q, page: 1 }))}
              onRoleChange={(role) => setPageData((pd: any) => ({ ...pd, role, page: 1 }))}
            />
          </div>
          <div className="ml-4">
            <ActionsBar />
          </div>
        </div>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="">User</TableHead>
                  <TableHead className="">Email</TableHead>
                  <TableHead className="">Role</TableHead>
                  <TableHead className="">Status</TableHead>
                  <TableHead className="">Created At</TableHead>
                  <TableHead className="">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Loading state */}
                {loading && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6">
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Loading users...
                      </div>
                    </TableCell>
                  </TableRow>
                )}

                {error && !loading && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-6 text-destructive font-medium"
                    >
                      {error?.response?.data?.error ||
                        error?.response?.data?.message ||
                        error?.message ||
                        'Failed to fetch users'}
                    </TableCell>
                  </TableRow>
                )}

                {/* Empty state */}
                {!loading && !error && users?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}

                {/* Users list */}
                {!loading &&
                  !error &&
                  users?.map((user: any, index: number) => {
                    const roleKey = user?.role?.slug as keyof typeof roleConfig;
                    const roleInfo = roleConfig[roleKey];
                    const RoleIcon = roleInfo?.icon || User;
                    // Status: assume user.status is 'active' or 'inactive'
                    const status = user.status === 'inactive' ? 'Inactive' : 'Active';
                    const statusColor =
                      user.status === 'inactive'
                        ? 'bg-gray-400/10 text-gray-600 border-gray-400/20'
                        : 'bg-green-500/10 text-green-600 border-green-500/20';

                    return (
                      <tr key={user.id} className="border-border hover:bg-muted/50">
                        <TableCell className="">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-primary" />
                            </div>
                            <span className="font-medium">{user.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">{user.email}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={roleInfo?.className}>
                            <RoleIcon className="w-3 h-3 mr-1" />
                            {roleInfo?.label ?? 'Unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={statusColor}>
                            {status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.createdAt ? format(new Date(user.createdAt), 'PPpp') : '-'}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 ">
                            <Button
                              className="cursor-pointer"
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(user)}
                            >
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              className="cursor-pointer"
                              variant="destructive"
                              onClick={() => handleDelete(user)}
                              disabled={isPending && userToDelete?.id === user.id}
                            >
                              {isPending && userToDelete?.id === user.id ? (
                                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4 mr-1" />
                              )}
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </tr>
                    );
                  })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      <NewUserDialog
        user={selectedUser}
        isEditMode={true}
        open={dialogOpen}
        onOpenChange={handleDialogClose}
      />

      {/* Delete confirmation */}
      <ConfirmDeleteDialog
        title="Delete User"
        description={'Are you sure you want to delete '}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        loading={isPending}
        error={error}
      />
    </>
  );
}
