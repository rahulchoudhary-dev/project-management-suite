'use client';

import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';

interface UsersFiltersProps {
  q: string;
  role: number | undefined;
  roles: { id: number; name: string }[] | undefined;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: number | undefined) => void;
}

export function UsersFilters({ q, role, roles, onSearchChange, onRoleChange }: UsersFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
      {/* Search Input */}
      <div className="relative flex-1 w-64 dark:border-2 border-gray-600 rounded-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground dark:text-white" />
        <input
          type="text"
          placeholder="Search users..."
          value={q}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Role Filter */}
      <Select
        value={role ? roles?.find((r) => r.id === role)?.name : 'all'}
        onValueChange={(v) =>
          onRoleChange(v === 'all' ? undefined : roles?.find((r) => r.name === v)?.id)
        }
      >
        <SelectTrigger className="w-full sm:w-[180px] dark:border-2 border-gray-600 py-5">
          <SelectValue placeholder="All Roles" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Roles</SelectItem>
          {roles?.map((r) => (
            <SelectItem key={r.id} value={r.name}>
              {r.name}
            </SelectItem>
          )) || null}
        </SelectContent>
      </Select>
    </div>
  );
}
