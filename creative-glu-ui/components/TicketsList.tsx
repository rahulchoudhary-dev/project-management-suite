'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { TicketsFormModal } from '@/components/TicketsFormModal';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useUpdateTicket } from '@/lib/queries/updateTicket';
import { useDeleteTicket } from '@/lib/queries/deleteTicket';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import ConfirmDeleteDialog from './ConfirmDeleteDialog';
import { formatDate } from '@/utils/formateDate';
import { TICKET_STATUS } from '@/constants';
import TicketTable from './TicketTable';
import TicketActions from './TicketActions';
import TicketDetailsModal from './TicketDetailsModal';

export function TicketsList({ error, isLoading, refetchTickets, tickets, isTableView }: any) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const updateMutation = useUpdateTicket();
  const deleteMutation = useDeleteTicket();

  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTicket, setEditTicket] = useState<any>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteError, setDeleteError] = useState<any>(null);
  const [isPending, setIsPending] = useState(false);
  const [ticketIdToDelete, setTicketIdToDelete] = useState('');

  const handleView = (ticket: any) => {
    setSelectedTicket(ticket);
    setOpen(true);
  };

  const handleEdit = (ticket: any) => {
    setEditTicket(ticket);
    setEditModalOpen(true);
  };

  const handleDelete = (ticketId: any) => {
    setTicketIdToDelete(ticketId);
    setDeleteDialogOpen(true);
  };

  const handleShare = (ticket: any) => {
    const key = ticket?.ticket_key || ticket?.id;
    const url = `${window.location.origin}/tickets/share/${encodeURIComponent(key)}`;
    navigator.clipboard
      .writeText(url)
      .then(() => successToast('Share link copied to clipboard'))
      .catch((err) => {
        console.error('Failed to copy share link', err);
        errorToast('Failed to copy link');
      });
  };

  const confirmDelete = () => {
    if (!ticketIdToDelete) return;
    setIsPending(true);
    setDeleteError(null);
    deleteMutation.mutate(ticketIdToDelete, {
      onSuccess: () => {
        successToast('Ticket deleted successfully ✅');
        setDeleteDialogOpen(false);
        setTicketIdToDelete('');
        refetchTickets?.();
      },
      onError: (err: any) => {
        console.error('Delete ticket failed', err);
        setDeleteError(err?.response?.data || err);
        errorToast(err?.response?.data?.message || err?.message || 'Failed to delete ticket');
      },
      onSettled: () => setIsPending(false),
    });
  };

  const buildColumnsFrom = (sourceTickets: any[] = []) => {
    const cols: Record<string, any[]> = {};
    TICKET_STATUS.forEach((s) => (cols[s] = []));
    (sourceTickets || []).forEach((t: any) => {
      const key = t.status || 'open';
      if (!cols[key]) cols[key] = [];
      cols[key].push(t);
    });
    return cols;
  };

  const [localColumns, setLocalColumns] = useState<Record<string, any[]>>(
    buildColumnsFrom(tickets)
  );

  useEffect(() => {
    setLocalColumns(buildColumnsFrom(tickets));
  }, [tickets]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin mb-2" />
        <p>Loading tickets...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-destructive py-20">
        Something went wrong. Please try again.
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-sm">No tickets found.</p>
      </div>
    );
  }

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index)
      return;

    const sourceId = source.droppableId;
    const destId = destination.droppableId;
    const sourceList = Array.from(localColumns[sourceId] || []);
    const destList = Array.from(localColumns[destId] || []);

    const [moved] = sourceList.splice(source.index, 1);
    destList.splice(destination.index, 0, moved);

    const newColumns = {
      ...localColumns,
      [sourceId]: sourceList,
      [destId]: destList,
    };

    const prevColumns = JSON.parse(JSON.stringify(localColumns));
    setLocalColumns(newColumns);

    const ticketId = moved?.id;
    const newStatus = destId;
    if (!ticketId) return;

    updateMutation.mutate(
      { id: ticketId, data: { status: newStatus } },
      {
        onError: (err) => {
          console.error('Failed to update ticket status', err);
          errorToast('Failed to update ticket status');
          setLocalColumns(prevColumns);
        },
        onSettled: () => {
          successToast('Ticket updated successfully');
          refetchTickets?.();
        },
      }
    );
  };

  return (
    <>
      {isTableView ? (
        <div className="overflow-x-auto">
          <TicketTable
            tickets={tickets}
            onView={handleView}
            onEdit={handleEdit}
            onShare={handleShare}
            onDelete={handleDelete}
          />
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-4 overflow-x-auto pb-6">
            {TICKET_STATUS.map((status) => (
              <div key={status} className="w-80 min-w-[18rem]">
                <h3 className="text-sm font-semibold mb-2 capitalize">
                  {status.replace(/_/g, ' ')}
                </h3>
                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-h-[500px] max-h-[500px] overflow-y-auto rounded-lg p-3 bg-muted/10 border border-border dark:border-2 dark:border-gray-700 transition-all ${
                        snapshot.isDraggingOver ? 'ring-2 ring-primary/30' : ''
                      }`}
                    >
                      {localColumns[status]?.length === 0 ? (
                        <p className="text-xs text-muted-foreground text-center py-10">
                          No tickets
                        </p>
                      ) : (
                        localColumns[status]?.map((ticket, idx) => (
                          <Draggable
                            key={`ticket-${ticket.id}`}
                            draggableId={`ticket-${ticket.id}`}
                            index={idx}
                          >
                            {(prov, snap) => (
                              <div
                                ref={prov.innerRef}
                                {...prov.draggableProps}
                                {...prov.dragHandleProps}
                                className={`mb-4 rounded-md cursor-pointer  bg-white/80 dark:bg-gray-900 p-3 dark:border-2 dark:border-gray-500 hover:dark:border-blue-400 hover:border-blue-400 shadow-sm border border-border hover:scale-102 hover:shadow-md transition-all text-sm ${
                                  snap.isDragging ? 'opacity-90' : ''
                                }`}
                              >
                                <div className="mb-2 w-full">
                                  {/* Row 1: Title + Due Date */}
                                  <div className="flex items-center justify-between">
                                    <div className="font-medium text-primary text-[13px] leading-tight">
                                      {ticket.title}
                                    </div>

                                    <div className="text-[10px] text-muted-foreground">
                                      {ticket.due_date ? formatDate(ticket.due_date) : '-'}
                                    </div>
                                  </div>

                                  {/* Row 2: Key */}
                                  {ticket?.ticket_key && (
                                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-700 text-gray-100 border border-gray-600 tracking-wide inline-block mt-1 w-fit">
                                      {ticket.ticket_key}
                                    </span>
                                  )}
                                </div>

                                <div className="space-y-1 text-[12px] text-muted-foreground">
                                  <div className="flex justify-between">
                                    <span>{ticket.Project?.name ?? '-'}</span>
                                    <span className="capitalize">{ticket.priority}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>{ticket.assignee?.name ?? 'Unassigned'}</span>
                                    <span className="capitalize">{ticket.type}</span>
                                  </div>
                                </div>
                                <div className="space-y-1 text-[12px] text-muted-foreground">
                                  <div className="flex justify-between">
                                    <span>
                                      Created At :{' '}
                                      {ticket.created_at ? formatDate(ticket.created_at) : '-'}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex justify-end gap-2 pt-2 mt-2 border-t-2 dark:border-gray-700">
                                  <TicketActions
                                    ticket={ticket}
                                    onView={handleView}
                                    onEdit={handleEdit}
                                    onShare={handleShare}
                                    onDelete={handleDelete}
                                  />
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      )}
      <TicketDetailsModal open={open} onOpenChange={setOpen} ticket={selectedTicket} />
      <TicketsFormModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        ticket={editTicket}
        isEditTrue={true}
        onSubmitSuccess={() => {
          setEditModalOpen(false);
          setEditTicket(null);
          refetchTickets();
        }}
      />

      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Ticket"
        description="This ticket will be permanently deleted. Are you sure?"
        onConfirm={confirmDelete}
        loading={isPending}
        error={deleteError?.message}
      />
    </>
  );
}
