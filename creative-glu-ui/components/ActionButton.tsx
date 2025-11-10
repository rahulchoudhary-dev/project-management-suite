import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TicketActionButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
  tooltip?: string;
}

export default function ActionButton({
  icon,
  onClick,
  className,
  tooltip,
}: TicketActionButtonProps) {
  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={onClick}
      title={tooltip}
      className={cn(
        'h-6 w-6 cursor-pointer transition-all duration-150 hover:scale-110 active:scale-90 hover:bg-accent active:bg-accent/60 rounded-md',
        className
      )}
    >
      {icon}
    </Button>
  );
}
