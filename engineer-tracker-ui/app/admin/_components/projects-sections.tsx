'use client';

import { useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { useProjectsQuery } from '@/lib/queries/projects';
import { ProjectsTable } from '@/components/projects-table';
import ResponsivePagination from 'react-responsive-pagination';

export default function ProjectsSection() {
  const [pageData, setPageData] = useState({
    page: 1,
    limit: 10,
    q: '',
    status: undefined as number | undefined,
  });

  const debouncedQuery = useDebounce(pageData.q, 400);

  const {
    data: projectsData,
    isLoading: projectsLoading,
    error,
    refetch: onProjectUpdated,
  } = useProjectsQuery({
    ...pageData,
    q: debouncedQuery,
  });

  return (
    <div className="space-y-6">
      {/* Filters */}

      <ProjectsTable
        projects={projectsData?.data?.projects}
        loading={projectsLoading}
        error={error}
        onProjectUpdated={onProjectUpdated}
        pageData={pageData}
        setPageData={setPageData}
      />
      <ResponsivePagination
        current={pageData.page}
        total={projectsData?.data?.pagination?.totalPages || 1}
        onPageChange={(page) => setPageData((pd) => ({ ...pd, page }))}
      />
    </div>
  );
}
