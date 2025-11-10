import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: 'not-started' | 'in-progress' | 'testing' | 'done';
  className?: string;
}

const statusConfig = {
  'not-started': {
    label: 'Not Started',
    className: 'bg-muted text-muted-foreground border-muted-foreground/20',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  },
  testing: {
    label: 'Testing',
    className: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  },
  done: {
    label: 'Done',
    className: 'bg-green-500/10 text-green-500 border-green-500/20',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
