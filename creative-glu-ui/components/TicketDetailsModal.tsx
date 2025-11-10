'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  User,
  Bug,
  ClipboardList,
  Zap,
  Layers,
  FileText,
  Mail,
  Hash,
  Eye,
  Download,
  Paperclip,
  X,
  Flag,
} from 'lucide-react';
import { format } from 'date-fns';
import Image from 'next/image';
import TicketComments from './TicketComments';
import { TICKET_TABS } from '@/constants';

const TYPE_ICONS = {
  bug: <Bug className="w-5 h-5 text-red-500" />,
  task: <ClipboardList className="w-5 h-5 text-blue-500" />,
  feature: <Zap className="w-5 h-5 text-green-500" />,
  story: <Layers className="w-5 h-5 text-purple-500" />,
  epic: <FileText className="w-5 h-5 text-pink-500" />,
};

export default function TicketDetailsModal({ open, onOpenChange, ticket }: any) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  if (!ticket) return null;
  const attachments = ticket?.attachments || [];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-7xl p-6 dark:bg-gray-800 overflow-y-auto max-h-[90vh]">
          <DialogClose asChild>
            <button
              className="absolute top-3 cursor-pointer right-3 z-10 text-black dark:text-white transition"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </DialogClose>

          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-semibold">
              {TYPE_ICONS[ticket.type as keyof typeof TYPE_ICONS]}
              <Hash className="w-4 h-4 text-muted-foreground" />
              <span>{ticket?.title}</span>
            </DialogTitle>

            {ticket?.ticket_key && (
              <span className="text-sm font-mono px-2 py-1 rounded-md bg-gray-700 text-gray-100 border border-gray-600 tracking-wide">
                {ticket?.ticket_key}
              </span>
            )}
          </DialogHeader>

          {/* 🔥 Tabs Section */}
          <Tabs defaultValue={TICKET_TABS.DETAILS} className="mt-4 ">
            <TabsList className="w-full grid grid-cols-2 cursor-pointer">
              <TabsTrigger className="cursor-pointer hover:scale-105" value={TICKET_TABS.DETAILS}>
                Details
              </TabsTrigger>
              <TabsTrigger className="cursor-pointer hover:scale-105" value={TICKET_TABS.COMMENTS}>
                Comments
              </TabsTrigger>
            </TabsList>

            {/* ✅ DETAILS TAB */}
            <TabsContent value={TICKET_TABS.DETAILS} className="mt-4 space-y-4">
              {/* 🔹 Ticket Overview */}
              <div className="mt-1 border border-border rounded-2xl p-4 bg-gradient-to-br from-muted/50 to-muted/20 shadow-sm">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-primary">
                  <ClipboardList className="w-5 h-5 text-primary" /> Ticket Overview
                </h3>

                <div className="flex flex-wrap gap-3">
                  {/* Type */}
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1 bg-blue-500/10 text-blue-600 border-blue-500/20 px-3 py-1.5 rounded-full"
                  >
                    <Layers className="w-4 h-4" /> Type:{' '}
                    <span className="capitalize">{ticket?.type}</span>
                  </Badge>

                  {/* Priority */}
                  <Badge
                    variant="outline"
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${
                      ticket.priority === 'high'
                        ? 'bg-red-500/10 text-red-600 border-red-500/20'
                        : ticket.priority === 'medium'
                          ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
                          : 'bg-green-500/10 text-green-600 border-green-500/20'
                    }`}
                  >
                    <Flag className="w-4 h-4" /> Priority:{' '}
                    <span className="capitalize">{ticket?.priority}</span>
                  </Badge>

                  {/* Status */}
                  <Badge
                    variant="outline"
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${
                      ticket?.status === 'completed'
                        ? 'bg-green-500/10 text-green-600 border-green-500/20'
                        : ticket?.status === 'in_progress'
                          ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
                          : 'bg-gray-500/10 text-gray-600 border-gray-500/20'
                    }`}
                  >
                    <Zap className="w-4 h-4" /> Status:{' '}
                    <span className="capitalize">{ticket?.status.replace(/_/g, ' ')}</span>
                  </Badge>

                  {/* Due Date */}
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1 bg-emerald-500/10 text-emerald-600 border-emerald-500/20 px-3 py-1.5 rounded-full"
                  >
                    <Calendar className="w-4 h-4" />
                    {ticket?.due_date ? (
                      <>Due: {format(new Date(ticket?.due_date), 'dd MMM yyyy')}</>
                    ) : (
                      'No Due Date'
                    )}
                  </Badge>
                </div>
              </div>

              {/* Description */}
              {ticket.description && (
                <p className="text-base text-muted-foreground leading-relaxed mt-2">
                  {ticket?.description}
                </p>
              )}

              {/* Creator / Assignee */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
                {ticket.creator && (
                  <div className="p-4 rounded-2xl border border-border bg-muted/40">
                    <h3 className="font-semibold text-lg flex items-center gap-2 text-indigo-600 mb-2">
                      <User className="w-5 h-5 text-indigo-500" /> Creator
                    </h3>
                    <p className="font-medium">{ticket.creator.name}</p>
                    <p className="text-sm flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      {ticket.creator.email}
                    </p>
                  </div>
                )}

                {ticket.assignee && (
                  <div className="p-4 rounded-2xl border border-border bg-muted/40">
                    <h3 className="font-semibold text-lg flex items-center gap-2 text-purple-600 mb-2">
                      <User className="w-5 h-5 text-purple-500" /> Assignee
                    </h3>
                    <p className="font-medium">{ticket.assignee.name}</p>
                    <p className="text-sm flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      {ticket.assignee.email}
                    </p>
                  </div>
                )}
              </div>

              {/* Attachments */}
              {attachments.length > 0 && (
                <div className="p-4 rounded-xl border bg-muted/30">
                  <h3 className="font-semibold flex items-center gap-2 mb-3">
                    <Paperclip className="w-4 h-4 text-primary" /> Attachments ({attachments.length}
                    )
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {attachments.map((file: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg bg-muted/30"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate max-w-[140px] text-sm">{file.file_name}</span>
                        </div>

                        <div className="flex gap-2">
                          {file.file_type.startsWith('image/') && (
                            <button onClick={() => setPreviewImage(file.file_url)}>
                              <Eye className="w-4 h-4 text-primary" />
                            </button>
                          )}
                          <a href={file.file_url} target="_blank" download>
                            <Download className="w-4 h-4 text-muted-foreground" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* ✅ COMMENTS TAB */}
            <TabsContent value={TICKET_TABS.COMMENTS} className="mt-4">
              <TicketComments ticketId={ticket?.id} />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* 🔍 Image Preview */}
      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="max-w-3xl p-0 bg-black/90">
          <DialogClose asChild>
            <button className="absolute top-3 right-3">
              <X className="w-6 h-6 text-white" />
            </button>
          </DialogClose>

          {previewImage && (
            <Image
              src={previewImage}
              alt="Preview"
              width={1000}
              height={600}
              quality={100}
              className="w-full object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
