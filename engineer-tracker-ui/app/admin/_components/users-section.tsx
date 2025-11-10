'use client';

import { useState } from 'react';
import { useUsersQuery } from '@/lib/queries/users';
import { useDebounce } from '@/hooks/use-debounce';
import { UsersTable } from '@/components/users-table';
import ResponsivePagination from 'react-responsive-pagination';

export default function UsersSection() {
  const [pageData, setPageData] = useState({
    page: 1,
    limit: 10,
    q: '',
    role: undefined as number | undefined,
  });

  const debouncedQuery = useDebounce(pageData.q, 400);

  const { data, refetch, isLoading, error } = useUsersQuery({
    ...pageData,
    q: debouncedQuery,
  });

  return (
    <div className="space-y-6 ">
      <UsersTable
        users={data?.users}
        loading={isLoading}
        onUserUpdated={() => refetch()}
        pageData={pageData}
        setPageData={setPageData}
        error={error}
      />
      <ResponsivePagination
        current={pageData.page}
        total={data?.pagination?.totalPages || 1}
        onPageChange={(page) => setPageData((pd) => ({ ...pd, page }))}
      />
    </div>
  );
}
