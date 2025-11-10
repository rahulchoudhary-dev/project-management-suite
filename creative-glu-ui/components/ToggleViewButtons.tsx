import { Button } from '@/components/ui/button';
import { List, Columns } from 'lucide-react';

interface ToggleViewButtonsProps {
  isTableView: boolean;
  onToggle: (value: boolean) => void;
}

export default function ToggleViewButtons({ isTableView, onToggle }: ToggleViewButtonsProps) {
  return (
    <div className="inline-flex items-center rounded-md bg-muted/10 p-1">
      <Button
        size="icon"
        variant={isTableView ? 'secondary' : 'ghost'}
        onClick={() => onToggle(true)}
        className="rounded-sm"
      >
        <List className="w-4 h-4" />
      </Button>

      <Button
        size="icon"
        variant={!isTableView ? 'secondary' : 'ghost'}
        onClick={() => onToggle(false)}
        className="rounded-sm"
      >
        <Columns className="w-4 h-4" />
      </Button>
    </div>
  );
}
