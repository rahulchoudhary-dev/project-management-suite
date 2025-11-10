'use client';

import { useEffect } from 'react';
import { useGetPMTicketsByUserId } from '@/lib/queries/getTicketsByUserId';
import TicketsContainer from '@/components/TicketsContainer';
import { useMyProjects } from '@/lib/queries/myProjects';
import { useTicketsQuery } from '@/hooks/useTicketsQuery';

export default function TicketsTab({ userId, MyProjectList }: any) {
  const { ticketQuery, setTicketQuery } = useTicketsQuery(userId, MyProjectList);

  useEffect(() => {
    if (MyProjectList?.length && !ticketQuery.projectId) {
      setTicketQuery((prev) => ({
        ...prev,
        projectId: String(MyProjectList[0]?.id),
      }));
    }
  }, [MyProjectList, ticketQuery.projectId]);

  const {
    data: tickets,
    isLoading,
    error,
    refetch: refetchTicktes,
  } = useGetPMTicketsByUserId(ticketQuery);

  const { data: userProjects } = useMyProjects(userId);
  return (
    <div className="w-full">
      <div className="rounded-2xl dark:bg-gray-900 bg-white/90 shadow-lg border border-border p-6">
        {MyProjectList?.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-4"></div>
            <TicketsContainer
              pageData={ticketQuery}
              setPageData={setTicketQuery}
              tickets={tickets}
              error={error}
              isLoading={isLoading}
              refetchTickets={refetchTicktes}
              projectsList={userProjects}
            />
          </>
        ) : (
          <p className="text-muted-foreground text-center">
            No projects found. Please create or join a project first.
          </p>
        )}
      </div>
    </div>
  );
}
