'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, FileText, Edit, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { useDeleteProjectMutation } from '@/lib/queries/projects';
import NewProjectDialog from '@/app/admin/_components/new-project-dialog';
import { ProjectFilters } from '@/app/admin/_components/projectFilters';
import { useProjectStatusesQuery } from '@/lib/queries/projectStatus';
import ActionsBar from '@/app/admin/_components/actions-bar';
import AddProjectMemberDialog from '@/components/add-project-member-dialog';
import { useSuccessToast } from '@/hooks/use-toast';
import ConfirmDeleteDialog from './ConfirmDeleteDialog';
import { statusClasses } from '@/constants';

export function ProjectsTable({
  projects = [],
  loading = false,
  error,
  onProjectUpdated,
  pageData,
  setPageData,
}: {
  projects: any;
  loading?: boolean;
  error: any;
  onProjectUpdated?: any;
  pageData?: any;
  setPageData?: any;
}) {
  const [addMemberDialogOpen, setAddMemberDialogOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const { data: projectStatusList, isLoading } = useProjectStatusesQuery();

  const successToast = useSuccessToast();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<any | null>(null);
  const {
    mutate: deleteProjectMutation,
    isPending,
    error: deleteError,
  } = useDeleteProjectMutation();

  const handleDelete = (project: any) => {
    setProjectToDelete(project);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!projectToDelete) return;
    deleteProjectMutation(projectToDelete.id, {
      onSuccess: () => {
        successToast('Project deleted');
        onProjectUpdated?.();
        setDeleteDialogOpen(false);
        setProjectToDelete(null);
      },
    });
  };
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const handleEdit = (project: any) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  const handleOpenAddMember = (projectId: number) => {
    setSelectedProjectId(projectId);
    setAddMemberDialogOpen(true);
  };
  return (
    <>
      <Card className="border-border w-full dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <CardHeader className="w-full">
            <CardTitle>Projects</CardTitle>
            <CardDescription>Manage all projects and their statuses</CardDescription>
          </CardHeader>
          <div>
            <ProjectFilters
              q={pageData.q}
              status={pageData.status}
              statusData={projectStatusList}
              onSearchChange={(q) => setPageData((pd: any) => ({ ...pd, q, page: 1 }))}
              onStatusChange={(status) => setPageData((pd: any) => ({ ...pd, status, page: 1 }))}
            />
          </div>
          <div className="mx-4 ">
            <ActionsBar />
          </div>
        </div>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead>Project</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Creator</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Loading */}
                {loading && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-6">
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Loading projects...
                      </div>
                    </TableCell>
                  </TableRow>
                )}

                {!loading && !error && projects?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                      No projects found.
                    </TableCell>
                  </TableRow>
                )}

                {/* Projects list */}
                {projects?.map((project: any, index: number) => {
                  const statusColor =
                    statusClasses[project.status?.slug ?? ''] ??
                    'bg-gray-500/10 text-gray-700 border-gray-500/20';

                  return (
                    <tr key={project.id} className="border-border hover:bg-muted/50">
                      {/* Project Name */}
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <span className="font-medium">{project.name}</span>
                        </div>
                      </TableCell>

                      {/* Description */}
                      <TableCell className="text-muted-foreground max-w-xs truncate">
                        {project.description || '-'}
                      </TableCell>

                      {/* Creator (name + email) */}
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{project.creator?.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {project.creator?.email}
                          </span>
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <Badge variant="outline" className={statusColor}>
                          {project.status?.name ?? 'Unknown'}
                        </Badge>
                      </TableCell>

                      {/* Start Date */}
                      <TableCell>
                        {project.startDate ? format(new Date(project.startDate), 'PP') : '-'}
                      </TableCell>

                      {/* End Date */}
                      <TableCell>
                        {project.endDate ? format(new Date(project.endDate), 'PP') : '-'}
                      </TableCell>

                      {/* Created At */}
                      <TableCell>
                        {project.createdAt ? format(new Date(project.createdAt), 'PPpp') : '-'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            className="cursor-pointer"
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(project)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            className="cursor-pointer"
                            size="sm"
                            variant="secondary"
                            onClick={() => handleOpenAddMember(project.id)}
                          >
                            + Add Member
                          </Button>
                          <Button
                            className="cursor-pointer"
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(project)}
                            disabled={isPending && projectToDelete?.id === project.id}
                          >
                            {isPending && projectToDelete?.id === project.id ? (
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
      {/* Delete confirmation dialog */}

      <ConfirmDeleteDialog
        title="Delete Project"
        description={'Are you sure you want to delete'}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        loading={isPending}
        error={deleteError?.message}
      />

      <NewProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isEditMode={true}
        selectedProject={selectedProject}
      />
      <AddProjectMemberDialog
        projectId={selectedProjectId as number}
        open={addMemberDialogOpen}
        onOpenChange={setAddMemberDialogOpen}
        onMemberAdded={onProjectUpdated}
      />
    </>
  );
}
