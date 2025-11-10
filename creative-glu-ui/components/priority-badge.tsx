import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
  className?: string;
}

const priorityConfig = {
  low: {
    label: 'Low',
    className: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  },
  medium: {
    label: 'Medium',
    className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  },
  high: {
    label: 'High',
    className: 'bg-red-500/10 text-red-500 border-red-500/20',
  },
};

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
