'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Sparkles, TrendingUp } from 'lucide-react';

export function ClientHeader() {
  return (
    <div className="relative overflow-hidden">
      <Card className="border-border bg-gradient-to-br from-card to-card/50">
        <CardContent className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Code className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-balance mb-2">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Creative Glu
                </span>{' '}
                Progress
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Track the latest approved features and creative improvements
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border/50">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="font-medium">Quality Assured</p>
                <p className="text-sm text-muted-foreground">All updates reviewed & approved</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border/50">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="font-medium">Continuous Progress</p>
                <p className="text-sm text-muted-foreground">Regular feature updates</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border/50">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Production Ready</p>
                <p className="text-sm text-muted-foreground">Tested & deployed features</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
