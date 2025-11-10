'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { PriorityBadge } from '@/components/priority-badge';
import { Calendar, Edit, CheckCircle, XCircle, Clock } from 'lucide-react';
import type { Update } from '@/lib/data';
import { format } from 'date-fns';

interface UpdateCardProps {
  update: Update;
  showActions?: boolean;
  onEdit?: (update: Update) => void;
}

export function UpdateCard({ update, showActions = false, onEdit }: UpdateCardProps) {
  const getStatusIcon = () => {
    if (update.approved) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (update.rejected) return <XCircle className="w-4 h-4 text-red-500" />;
    return <Clock className="w-4 h-4 text-yellow-500" />;
  };

  const getStatusText = () => {
    if (update.approved) return 'Approved';
    if (update.rejected) return 'Rejected';
    return 'Pending Review';
  };

  return (
    <div>
      <Card className="border-border hover:border-primary/20 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">{update.featureTitle}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {update.featureKey}
                </Badge>
                <span className="text-muted-foreground">•</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(update.submittedAt), 'MMM d, yyyy')}
                </span>
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon()}
              <span className="text-sm font-medium">{getStatusText()}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-foreground leading-relaxed">{update.description}</p>

          <div className="flex items-center gap-2 flex-wrap">
            <StatusBadge status={update.status} />
            <PriorityBadge priority={update.priority} />
            {update.readyForClient && (
              <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                Client Ready
              </Badge>
            )}
          </div>

          {update.pmNotes && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-1">PM Notes:</p>
              <p className="text-sm text-muted-foreground">{update.pmNotes}</p>
            </div>
          )}

          {showActions && !update.approved && !update.rejected && (
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit?.(update)}
                className="flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
