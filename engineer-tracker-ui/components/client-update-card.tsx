'<use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/status-badge';
import { Calendar, CheckCircle, User } from 'lucide-react';
import type { Update } from '@/lib/data';
import { format } from 'date-fns';

interface ClientUpdateCardProps {
  update: Update;
  index: number;
}

export function ClientUpdateCard({ update, index }: ClientUpdateCardProps) {
  return (
    <div className="h-full">
      <Card className="border-border hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-2">
            <Badge variant="outline" className="text-xs">
              {update.featureKey}
            </Badge>
            <div className="flex items-center gap-1 text-green-500">
              <CheckCircle className="w-4 h-4" />
              <span className="text-xs font-medium">Approved</span>
            </div>
          </div>
          <CardTitle className="text-xl text-balance leading-tight">
            {update.featureTitle}
          </CardTitle>
          <CardDescription className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {update.engineerName}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {format(new Date(update.approvedAt || update.submittedAt), 'MMM d, yyyy')}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <p className="text-sm text-foreground leading-relaxed mb-4 flex-1">
            {update.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <StatusBadge status={update.status} />
            {update.readyForClient && (
              <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                Client Ready
              </Badge>
            )}
          </div>

          {update.pmNotes && (
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <p className="text-xs font-medium text-muted-foreground mb-1">Project Notes:</p>
              <p className="text-sm">{update.pmNotes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
