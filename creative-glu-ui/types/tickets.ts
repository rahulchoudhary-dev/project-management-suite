export type TicketQueryParams = {
  page: number;
  limit: number;
  status: string;
  priority: string;
  type: string;
  projectId: string;
  userId?: number | string | null;
  q?: string;
  milestoneId?: string;
};
