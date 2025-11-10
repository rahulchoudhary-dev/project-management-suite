'use client';

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { LIMIT_OPTIONS } from '@/constants';

interface RowsPerPageSelectProps {
  value: number;
  onChange: (value: number) => void;
}

export default function RowsPerPageSelect({ value, onChange }: RowsPerPageSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <Label className="text-sm text-muted-foreground">Rows per page:</Label>
      <Select value={String(value)} onValueChange={(val) => onChange(Number(val))}>
        <SelectTrigger className="w-[100px] dark:border-gray-600 border border-border/50 focus:ring-2 focus:ring-primary/40 transition-all">
          <SelectValue placeholder="10" />
        </SelectTrigger>

        <SelectContent>
          {LIMIT_OPTIONS.map((num: number) => (
            <SelectItem key={num} value={String(num)}>
              {num}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
