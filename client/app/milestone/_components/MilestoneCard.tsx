'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Flag, FileText, Clock, Hash, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { MilestoneActions } from './MilestoneActions';
import MilestonesModal from '@/components/MilestonesModal';

interface MilestoneCardProps {
  milestone: {
    id: number;
    milestone_key?: string;
    title: string;
    description?: string;
    notes?: string;
    priority?: string;
    status?: string;
    startDate?: string;
    dueDate?: string;
    createdAt?: string;
    updatedAt?: string;
    owner?: {
      id: number;
      name: string;
      email: string;
    };
  };
}

export default function MilestoneCard({ milestone }: MilestoneCardProps) {
  const {
    id,
    milestone_key,
    title,
    description,
    notes,
    priority,
    status,
    startDate,
    dueDate,
    createdAt,
    updatedAt,
    owner,
  } = milestone;

  const priorityColor = {
    Low: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
    Medium:
      'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800',
    High: 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800',
    Critical:
      'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800',
  }[priority || 'Low'];

  const statusColor = {
    pending:
      'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
    'in-progress':
      'bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
    completed:
      'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
  }[status || 'pending'];

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editedData, setEditedData] = useState<any>();

  const onEdit = () => {
    setEditedData({ ...milestone });
    setSelectedProjectId('37');
    setOpen(true);
  };

  return (
    <>
      <Card
        className={cn(
          'rounded-2xl p-4 transition-all group border shadow-sm',
          'bg-white border-gray-200 hover:shadow-md hover:border-gray-300',
          'dark:bg-gray-800'
        )}
      >
        <CardHeader className="pb-2 flex flex-row items-start justify-between">
          <div>
            <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100 leading-tight group-hover:text-blue-500 transition">
              {title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
              {description || 'No description provided.'}
            </p>
          </div>
          <Badge className={cn('capitalize border text-xs font-medium', statusColor)}>
            {status}
          </Badge>
        </CardHeader>

        <CardContent className="pt-2 space-y-3 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
              <Hash size={12} />
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {milestone_key}
              </span>
            </div>
            <Badge className={cn('capitalize border text-xs px-2 font-medium', priorityColor)}>
              {priority}
            </Badge>
          </div>

          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Calendar size={12} />
            <span>
              {startDate ? format(new Date(startDate), 'PP') : 'N/A'} →{' '}
              {dueDate ? format(new Date(dueDate), 'PP') : 'N/A'}
            </span>
          </div>

          {owner && (
            <div className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
              <User size={12} />
              <span>
                <span className="font-medium text-gray-800 dark:text-gray-200">{owner.name}</span>{' '}
                <span className="text-gray-500 dark:text-gray-500">({owner.email})</span>
              </span>
            </div>
          )}

          {notes && (
            <div className="flex items-start gap-1 text-gray-600 dark:text-gray-400">
              <FileText size={12} className="mt-0.5" />
              <p className="line-clamp-2">{notes}</p>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between items-center border-t border-gray-100 dark:border-zinc-800 pt-2 mt-1">
          <div className="flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-gray-500">
            <div className="flex items-center gap-1">
              <Clock size={10} />
              <span>Created: {createdAt ? format(new Date(createdAt), 'PP') : '-'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={10} />
              <span>Updated: {updatedAt ? format(new Date(updatedAt), 'PP') : '-'}</span>
            </div>
          </div>

          <MilestoneActions id={id} onEdit={onEdit} setEditedData={setEditedData} />
        </CardFooter>
      </Card>

      <MilestonesModal
        open={open}
        onOpenChange={setOpen}
        projectId={selectedProjectId ? Number(selectedProjectId) : undefined}
        onCreate={() => {}}
        isEditTrue={true}
        editedData={editedData}
      />
    </>
  );
}
