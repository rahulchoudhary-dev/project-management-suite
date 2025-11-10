'use client';

import { TicketsFilter } from '@/components/TicketsFilter';
import { TicketsList } from '@/components/TicketsList';
import ResponsivePagination from 'react-responsive-pagination';

import RowsPerPageSelect from '@/components/RowsPerPageSelect';
import ToggleViewButtons from './ToggleViewButtons';
import { useState } from 'react';

export default function TicketsContainer({
  pageData,
  setPageData,
  tickets,
  error,
  isLoading,
  refetchTickets,
  projectsList,
}: any) {
  const [isTableView, setIsTableView] = useState(false);

  return (
    <div className="w-full pb-10 px-4">
      <div className="flex justify-between">
        <TicketsFilter
          pageData={pageData}
          setPageData={setPageData}
          userProjects={projectsList}
          refetchTickets={refetchTickets}
        />
        <ToggleViewButtons isTableView={isTableView} onToggle={setIsTableView} />
      </div>

      <TicketsList
        isTableView={isTableView}
        tickets={tickets?.data?.tickets}
        isLoading={isLoading}
        error={error}
        refetchTickets={refetchTickets}
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-4">
        <RowsPerPageSelect
          value={pageData.limit || 10}
          onChange={(val) =>
            setPageData((prev: any) => ({
              ...prev,
              limit: Number(val),
              page: 1,
            }))
          }
        />

        <div className="flex items-center gap-4">
          <p className="text-sm dark:text-white text-gray-900">
            Total :{' '}
            <span className="font-semibold text-foreground">
              {tickets?.data?.pagination?.total || 0}
            </span>
          </p>
          <ResponsivePagination
            current={pageData.page}
            total={tickets?.data?.pagination?.totalPages || 1}
            onPageChange={(page) => setPageData((pd: any) => ({ ...pd, page }))}
          />
        </div>
      </div>
    </div>
  );
}
