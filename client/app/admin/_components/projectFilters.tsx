'use client';

import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface UsersFiltersProps {
  q: string;
  status: number | undefined;
  statusData: { id: number; name: string }[] | undefined;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: number | undefined) => void;
}

export function ProjectFilters({
  q,
  status,
  statusData,
  onSearchChange,
  onStatusChange,
}: UsersFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between p-4">
      {/* Search Input */}
      <div className="relative flex-1 w-72 dark:border-2 border-gray-600 rounded-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search Projects by name..."
          value={q}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Role Filter */}
      <Select
        value={status ? statusData?.find((r) => r.id === status)?.name : 'all'}
        onValueChange={(v) =>
          onStatusChange(v === 'all' ? undefined : statusData?.find((r) => r.name === v)?.id)
        }
      >
        <SelectTrigger className="w-full sm:w-[180px] dark:border-2 border-gray-600 py-5">
          <SelectValue placeholder="All" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          {statusData?.map((r) => (
            <SelectItem key={r.id} value={r.name}>
              {r.name}
            </SelectItem>
          )) || null}
        </SelectContent>
      </Select>
    </div>
  );
}
