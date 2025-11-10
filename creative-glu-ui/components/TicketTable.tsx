'use client';

import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/utils/formateDate';
import TicketActions from './TicketActions';

type TicketTableProps = {
  tickets: any[];
  onView: (ticket: any) => void;
  onEdit: (ticket: any) => void;
  onShare: (ticket: any) => void;
  onDelete: (id: number) => void;
};

export default function TicketTable({
  tickets,
  onView,
  onEdit,
  onShare,
  onDelete,
}: TicketTableProps) {
  return (
    <table className="min-w-full border rounded-xl bg-background">
      <thead className="bg-muted/40">
        <tr>
          <th className="px-4 py-2 text-left">Title</th>
          <th className="px-4 py-2 text-left">Status</th>
          <th className="px-4 py-2 text-left">Priority</th>
          <th className="px-4 py-2 text-left">Due Date</th>
          <th className="px-4 py-2 text-left">Assignee</th>
          <th className="px-4 py-2 text-left">Project</th>
          <th className="px-4 py-2 text-left">Created</th>
          <th className="px-4 py-2 text-left">Actions</th>
        </tr>
      </thead>

      <tbody>
        {tickets.map((ticket: any) => (
          <tr key={ticket.id} className="border-b hover:bg-muted/10">
            <td className="px-4 py-2 font-semibold text-primary">{ticket.title}</td>

            <td className="px-4 py-2">
              <Badge variant="secondary" className="capitalize">
                {ticket.status?.replace(/_/g, ' ')}
              </Badge>
            </td>

            <td className="px-4 py-2">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {ticket.priority}
              </Badge>
            </td>

            <td className="px-4 py-2">{ticket.due_date ? formatDate(ticket.due_date) : '-'}</td>

            <td className="px-4 py-2">{ticket.assignee?.name ?? 'Unassigned'}</td>

            <td className="px-4 py-2">{ticket.Project?.name ?? '-'}</td>

            <td className="px-4 py-2">{ticket.created_at ? formatDate(ticket.created_at) : '-'}</td>

            <td className="px-4 py-2">
              <div className="flex gap-2">
                <TicketActions
                  ticket={ticket}
                  onView={onView}
                  onEdit={onEdit}
                  onShare={onShare}
                  onDelete={onDelete}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
