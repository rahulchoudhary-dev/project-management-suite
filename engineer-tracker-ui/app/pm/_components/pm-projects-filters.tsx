'use client';

import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useProjectStatusesQuery } from '@/lib/queries/projectStatus';

interface ProjectFilters {
  pageData: any;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: number | undefined) => void;
}

export function PMProjectFilters({ pageData, onSearchChange, onStatusChange }: ProjectFilters) {
  const { data: projectStatusList, isLoading } = useProjectStatusesQuery();

  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between p-4">
      {/* Search Input */}
      <div className="relative flex-1 w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search Projects by name..."
          value={pageData.q}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Role Filter */}
      <Select
        value={
          pageData?.status ? projectStatusList?.find((r) => r.id === pageData.status)?.name : 'all'
        }
        onValueChange={(v) =>
          onStatusChange(v === 'all' ? undefined : projectStatusList?.find((r) => r.name === v)?.id)
        }
      >
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="All" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          {projectStatusList?.map((r) => (
            <SelectItem key={r.id} value={r.name}>
              {r.name}
            </SelectItem>
          )) || null}
        </SelectContent>
      </Select>
    </div>
  );
}
