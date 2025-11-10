'use client';

import { useState, useEffect } from 'react';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { PlusCircle, Search } from 'lucide-react';
import { useDebounce } from '@/hooks/use-debounce';
import { useGetMilestones } from '@/lib/queries/milestones';
import {
  TICKET_STATUS_OPTIONS,
  TICKET_PRIORITY_OPTIONS,
  TICKET_TYPE_OPTIONS,
} from '@/constants/ticketFilters';
import { TicketsFormModal } from './TicketsFormModal';
import { getCurrentUser } from '@/lib/auth';
import DropdownFilter from './DropdownFilter';
import { selectItemClass, selectTriggerClass } from './ui/selectStyles';

interface TicketsFilterProps {
  pageData: any;
  setPageData: (data: any) => void;
  userProjects: any;
  refetchTickets: any;
}

export function TicketsFilter({
  pageData,
  setPageData,
  userProjects,
  refetchTickets,
}: TicketsFilterProps) {
  const user = getCurrentUser();

  const canAssign = ['project-manager', 'engineer'].includes(user?.role?.slug ?? '');

  const { data: projectMilestones } = useGetMilestones(pageData.projectId);
  const [searchQuery, setSearchQuery] = useState(pageData.q || '');
  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    setPageData((prev: any) => ({
      ...prev,
      q: debouncedSearch,
    }));
  }, [debouncedSearch, setPageData]);

  useEffect(() => {
    if (userProjects?.length && !pageData.projectId) {
      setPageData((prev: any) => ({
        ...prev,
        projectId: String(userProjects[0].id),
        milestoneId: '',
      }));
    }
  }, [userProjects, pageData.projectId, setPageData]);

  const handleFilterChange = (key: string, value: string) => {
    setPageData((prev: any) => {
      if (key === 'projectId') {
        return {
          ...prev,
          projectId: value === 'all' ? '' : value,
          milestoneId: '',
          page: 1,
        };
      }

      return {
        ...prev,
        [key]: value === 'all' ? '' : value,
        page: 1,
      };
    });
  };

  const [showModal, setShowModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleCreateTicket = (projectId: number) => {
    setSelectedProjectId(projectId);
    setShowModal(true);
  };

  const handleFormSuccess = () => {
    refetchTickets();
    setShowModal(false);
    setSelectedProjectId(null);
  };
  return (
    <div className="flex flex-wrap gap-6 items-end mb-6 p-4 rounded-2xl border border-border/40 dark:border-2 dark:border-gray-600 shadow-sm transition-all">
      {canAssign && (
        <button
          className="inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-xs rounded-md bg-primary text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/80 transition-colors"
          onClick={() => handleCreateTicket(pageData.projectId)}
        >
          <PlusCircle className="w-3.5 h-3.5" /> Create Ticket
        </button>
      )}
      {/* Status */}

      <DropdownFilter
        label="Status"
        value={pageData.status || 'all'}
        options={TICKET_STATUS_OPTIONS}
        onChange={(val) => handleFilterChange('status', val)}
      />

      {/* Priority */}
      <DropdownFilter
        label="Priority"
        value={pageData.priority || 'all'}
        options={TICKET_PRIORITY_OPTIONS}
        formatLabel={(opt) => opt.charAt(0).toUpperCase() + opt.slice(1)}
        onChange={(val) => handleFilterChange('priority', val)}
      />

      {/* Type */}
      <DropdownFilter
        label="Type"
        value={pageData.type || 'all'}
        options={TICKET_TYPE_OPTIONS}
        formatLabel={(opt) => opt.charAt(0).toUpperCase() + opt.slice(1)}
        onChange={(val) => handleFilterChange('type', val)}
      />

      {/* Project */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm font-medium text-muted-foreground">Project</Label>
        <Select
          value={pageData.projectId || (userProjects?.[0]?.id ? String(userProjects[0].id) : 'all')}
          onValueChange={(val) => handleFilterChange('projectId', val)}
        >
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Select Project" />
          </SelectTrigger>
          <SelectContent className="dark:border-2 dark:border-gray-600">
            {userProjects?.map((project: any) => (
              <SelectItem key={project.id} className={selectItemClass} value={String(project.id)}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Milestone */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm font-medium text-muted-foreground">Milestone</Label>
        <Select
          value={pageData.milestoneId || ''}
          onValueChange={(val) => handleFilterChange('milestoneId', val)}
        >
          <SelectTrigger className={selectTriggerClass}>
            {' '}
            <SelectValue placeholder="Select Milestone" />
          </SelectTrigger>
          <SelectContent className="dark:border-2 dark:border-gray-600">
            <SelectItem className="cursor-pointer" value="all">
              All
            </SelectItem>
            {projectMilestones?.length ? (
              projectMilestones.map((ms: any) => (
                <SelectItem className={selectItemClass} key={ms.id} value={String(ms.id)}>
                  {ms.title}
                </SelectItem>
              ))
            ) : (
              <div className="text-sm text-muted-foreground px-3 py-2 italic">
                No milestones found
              </div>
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Search */}
      <div className="relative flex-1 w-72 flex flex-col gap-2">
        <Label className="text-sm font-medium text-muted-foreground">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tickets by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border rounded-md dark:border-2 dark:border-gray-600 bg-transparent"
          />
        </div>
      </div>

      <TicketsFormModal
        open={showModal}
        onOpenChange={setShowModal}
        onSubmitSuccess={handleFormSuccess}
        projectId={selectedProjectId}
      />
    </div>
  );
}
