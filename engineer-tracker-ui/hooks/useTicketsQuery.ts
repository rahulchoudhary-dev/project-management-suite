'use client';
import { useEffect, useState } from 'react';
import { TicketQueryParams } from '@/types/tickets';

export const useTicketsQuery = (userId: any, projectList: any) => {
  const [ticketQuery, setTicketQuery] = useState<TicketQueryParams>({
    page: 1,
    limit: 100,
    status: '',
    priority: '',
    type: '',
    projectId: '',
    userId,
    q: '',
    milestoneId: '',
  });

  // Set default project only once
  useEffect(() => {
    if (!projectList?.length) return;
    setTicketQuery((prev) =>
      prev.projectId ? prev : { ...prev, projectId: String(projectList[0]?.id) }
    );
  }, [projectList]);

  return { ticketQuery, setTicketQuery };
};
