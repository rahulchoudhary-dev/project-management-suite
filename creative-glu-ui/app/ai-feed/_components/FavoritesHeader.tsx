'use client';

import BackButton from '@/components/BackButton';
import { getFormattedToday } from '@/utils/date';
import { CalendarDays, ArrowLeftCircle, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function FavoritesHeader({ isFetching, refetch, isLoading }: any) {
  const today = getFormattedToday();

  const loading = isFetching || isLoading;

  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight dark:text-white flex items-center gap-2">
            ⭐ Your Saved AI Feeds
          </h2>

          {loading && <RefreshCcw className="w-4 h-4 animate-spin text-yellow-500" />}
        </div>

        <p className="text-[12px] mt-2 dark:text-gray-300 leading-relaxed max-w-lg">
          View and revisit all the AI articles, tools, innovations, and research updates you’ve
          saved for future reference. Keep track of the insights that matter to you.
        </p>

        <div className="flex items-center gap-2 text-[12px] mt-3 dark:text-gray-300">
          <CalendarDays className="w-3 h-3" />
          <span>Today: {today}</span>
          <span className="animate-pulse text-yellow-500 ml-2">● Favorites</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <BackButton />
        <button
          onClick={() => refetch()}
          disabled={loading}
          className={`px-3 py-2 cursor-pointer flex items-center gap-2 rounded-lg shadow-md
          bg-gradient-to-r from-amber-500 to-yellow-500 text-white 
          transition-all
          ${loading ? 'opacity-60 cursor-not-allowed' : 'hover:scale-105'}
        `}
        >
          <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>

        <Link href="/ai-feed">
          <button className="px-3 py-2 cursor-pointer flex items-center gap-2 rounded-lg shadow-md bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:scale-105 transition-all">
            <ArrowLeftCircle className="w-4 h-4 " />
            Back to All Feeds
          </button>
        </Link>
      </div>
    </div>
  );
}
