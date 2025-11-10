import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DropdownFilterProps {
  label: string;
  value: string;
  options: any[];
  placeholder?: string;
  formatLabel?: (opt: string) => string;
  onChange: (value: string) => void;
  className?: string;
}

export default function DropdownFilter({
  label,
  value,
  options,
  placeholder = 'All',
  formatLabel,
  onChange,
  className = 'w-[150px]',
}: DropdownFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label className="text-sm font-medium text-muted-foreground">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          className={`${className} cursor-pointer hover:scale-105 
    dark:border-2 dark:border-gray-600 
    border border-border/50 
    hover:border-blue-500 dark:hover:border-blue-400
    focus:ring-2 focus:ring-primary/40 transition-all`}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="dark:border-2 dark:border-gray-600">
          <SelectItem value="all">{placeholder}</SelectItem>
          {options.map((opt) => (
            <SelectItem
              className="cursor-pointer hover:border-2 hover:border-gray-400"
              key={opt}
              value={opt}
            >
              {formatLabel ? formatLabel(opt) : opt.replace(/_/g, ' ')}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
