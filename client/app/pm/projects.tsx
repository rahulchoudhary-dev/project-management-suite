'use client';

import { useMyProjects } from '@/lib/queries/myProjects';
import { getCurrentUser } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Loader2,
  FileText,
  User,
  Calendar,
  PlusCircle,
  Briefcase,
  Users,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { TicketsFormModal } from '@/components/TicketsFormModal';
import { format } from 'date-fns';
import { PMProjectFilters } from './_components/pm-projects-filters';
import AddProjectMemberDialog from '@/components/add-project-member-dialog';
import { useState } from 'react';
import ActionsBar from '../admin/_components/actions-bar';

export default function ProjectsListPage({ isPMDashboard }: any) {
  const user = getCurrentUser();
  const userId = user?.id ? Number(user.id) : undefined;

  const [pageData, setPageData] = useState({
    page: 1,
    limit: 10,
    q: '',
    status: undefined as number | undefined,
  });

  const {
    data,
    isLoading,
    error,
    refetch: refetchProjectData,
  } = useMyProjects(userId!, {
    page: pageData.page,
    limit: pageData.limit,
    q: pageData.q,
    status: pageData.status,
  });

  const [showModal, setShowModal] = useState(false);
  const [addMemberDialogOpen, setAddMemberDialogOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleCreateTicket = (projectId: number) => {
    setSelectedProjectId(projectId);
    setShowModal(true);
  };

  const handleFormSuccess = () => {
    setShowModal(false);
    setSelectedProjectId(null);
  };

  const handleAddTeamMembers = (projectId: number) => {
    setSelectedProjectId(projectId);
    setAddMemberDialogOpen(true);
  };

  const onProjectUpdated = () => {
    setAddMemberDialogOpen(false);
    setSelectedProjectId(null);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight flex items-center gap-3 mb-2">
              <Briefcase className="w-8 h-8" />
              Projects Overview
            </h1>
            <p className="text-muted-foreground">Manage and track your project portfolio</p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <PMProjectFilters
              pageData={pageData}
              onSearchChange={(q) => setPageData((pd: any) => ({ ...pd, q, page: 1 }))}
              onStatusChange={(status) => setPageData((pd: any) => ({ ...pd, status, page: 1 }))}
            />
            {user?.role?.slug === 'project-manager' && (
              <ActionsBar refetchProjectData={refetchProjectData} />
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-primary/5 border-primary/10">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="p-2 bg-primary/10 rounded-full">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
                <h3 className="text-2xl font-bold">{data?.length || 0}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-500/5 border-green-500/10">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <h3 className="text-2xl font-bold">
                  {data?.filter((p: any) => p.status?.name === 'Completed')?.length || 0}
                </h3>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-orange-500/5 border-orange-500/10">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="p-2 bg-orange-500/10 rounded-full">
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <h3 className="text-2xl font-bold">
                  {data?.filter((p: any) => p.status?.name === 'In Progress')?.length || 0}
                </h3>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 text-muted-foreground py-20">
          <Loader2 className="w-6 h-6 animate-spin" />
          Loading projects...
        </div>
      ) : error ? (
        <div className="text-center text-destructive py-20">Failed to load projects.</div>
      ) : data?.length === 0 ? (
        <div className="text-center text-muted-foreground py-20">No projects found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
          {data?.map((project: any) => (
            <Card
              key={project.id}
              className="rounded-lg dark:border-2 dark:border-gray-500 hover:scale-105 hover:dark:border-gray-500 bg-background/50 hover:bg-background hover:border-border hover:shadow-md transition-all duration-200 overflow-hidden dark:bg-card/10 dark:hover:bg-card/20 "
            >
              <CardHeader className="pb-2 space-y-2 bg-muted/20 dark:bg-muted/5">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20 rounded-full dark:bg-primary/20 dark:border-primary/30"
                  >
                    {project?.status?.name ?? 'Unknown'}
                  </Badge>
                  <span className="text-xs text-muted-foreground/70">#{project?.id}</span>
                </div>
                <CardTitle className="flex items-start gap-2 text-base font-semibold text-foreground">
                  <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="truncate">{project?.name}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 pt-2 dark:bg-transparent">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Created</span>
                    </div>
                    <p className="font-medium">
                      {project.createdAt ? format(new Date(project.createdAt), 'PP') : '-'}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                      <User className="w-3.5 h-3.5" />
                      <span>Created By</span>
                    </div>
                    <p className="font-medium truncate" title={project?.creator?.email}>
                      {project?.creator?.name}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Start</span>
                    </div>
                    <p className="font-medium">
                      {project.startDate ? format(new Date(project?.startDate), 'PP') : '-'}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>End</span>
                    </div>
                    <p className="font-medium">
                      {project.endDate ? format(new Date(project.endDate), 'PP') : '-'}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2 mt-2 border-t border-border/50 dark:border-border/10">
                  {isPMDashboard && (
                    <button
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer rounded-md bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
                      onClick={() => handleAddTeamMembers(project.id)}
                    >
                      <Users className="w-3.5 h-3.5" /> Add Members
                    </button>
                  )}

                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-xs rounded-md bg-primary text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/80 transition-colors"
                    onClick={() => handleCreateTicket(project.id)}
                  >
                    <PlusCircle className="w-3.5 h-3.5" /> Create Ticket
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Ticket Modal */}
      <TicketsFormModal
        open={showModal}
        onOpenChange={setShowModal}
        onSubmitSuccess={handleFormSuccess}
        projectId={selectedProjectId}
      />

      {/* Add Members Dialog */}
      <AddProjectMemberDialog
        projectId={selectedProjectId as number}
        open={addMemberDialogOpen}
        onOpenChange={setAddMemberDialogOpen}
        onMemberAdded={onProjectUpdated}
      />
    </div>
  );
}
