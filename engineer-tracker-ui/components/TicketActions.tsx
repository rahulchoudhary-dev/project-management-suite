'use client';

import { Eye, Pencil, Copy, Trash2 } from 'lucide-react';
import ActionButton from './ActionButton';

type TicketActionsProps = {
  ticket: any;
  onView: (ticket: any) => void;
  onEdit: (ticket: any) => void;
  onShare: (ticket: any) => void;
  onDelete: (id: number) => void;
};

export default function TicketActions({
  ticket,
  onView,
  onEdit,
  onShare,
  onDelete,
}: TicketActionsProps) {
  return (
    <div className="flex justify-end gap-2">
      <ActionButton
        icon={<Eye className="w-3.5 h-3.5 text-blue-600" />}
        onClick={() => onView(ticket)}
        tooltip="View Ticket"
      />

      <ActionButton
        icon={<Pencil className="w-3.5 h-3.5 text-green-600" />}
        onClick={() => onEdit(ticket)}
        tooltip="Edit Ticket"
      />

      <ActionButton
        icon={<Copy className="w-3.5 h-3.5 text-muted-foreground" />}
        onClick={() => onShare(ticket)}
        tooltip="Copy Ticket Link"
      />

      <ActionButton
        icon={<Trash2 className="w-3.5 h-3.5 text-red-600" />}
        onClick={() => onDelete(ticket.id)}
        tooltip="Delete Ticket"
        className="hover:bg-red-50 active:bg-red-200 dark:hover:bg-red-900/30 dark:active:bg-red-900/50"
      />
    </div>
  );
}
