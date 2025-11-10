'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCcw, CalendarDays, Sparkles, Newspaper, BookmarkCheck } from 'lucide-react';
import Link from 'next/link';
import { useSuccessToast } from '@/hooks/use-toast';
import { getFormattedToday } from '@/utils/date';

export default function FeedHeader({ refetch, isFetching }: any) {
  const [isAnimating, setIsAnimating] = useState(false);
  const successToast = useSuccessToast();

  const today = getFormattedToday();

  const handleRefresh = async () => {
    setIsAnimating(true);

    setTimeout(() => {
      setIsAnimating(false);
      successToast('✅ Feed refreshed successfully!');
    }, 3000);

    await refetch();
  };

  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-bold tracking-tight dark:text-white flex items-center gap-2">
          🚀 AI & Tech Highlights
        </h2>

        <div className="text-[12px] mt-3 space-y-1 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span>
              Powered by AI that scans top sources across research journals, tech news, and
              innovation reports.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Newspaper className="w-3 h-3 text-blue-400" />
            <span>
              Updated every 24 hours — ensuring you never miss the latest advancements in AI &
              technology.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[12px] mt-3 dark:text-gray-300">
          <CalendarDays className="w-3 h-3" />
          <span>Today: {today}</span>
          <span className="animate-pulse text-green-500 ml-2">● Live</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link href="/ai-feed/favorites">
          <Button
            size="sm"
            className="flex cursor-pointer items-center gap-2 rounded-lg shadow-md bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:scale-105 transition-all"
          >
            <BookmarkCheck className="w-4 h-4" />
            My Favorites
          </Button>
        </Link>

        <Button
          variant="default"
          size="sm"
          onClick={handleRefresh}
          disabled={isFetching || isAnimating}
          className={`flex items-center gap-2 rounded-lg shadow-md bg-gradient-to-r from-violet-600 to-blue-600 text-white transition-all
            ${isAnimating ? 'scale-105 shadow-lg animate-pulse' : 'hover:scale-105'}
          `}
        >
          <RefreshCcw className={`w-4 h-4 ${(isFetching || isAnimating) && 'animate-spin'}`} />
          {isFetching || isAnimating ? 'Refreshing...' : 'Refresh Feed'}
        </Button>
      </div>
    </div>
  );
}
