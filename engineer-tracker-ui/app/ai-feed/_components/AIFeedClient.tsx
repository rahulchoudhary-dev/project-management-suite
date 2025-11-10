'use client';
import FeedHeader from './FeedHeader';
import FeedGrid from './FeedGrid';
import { useDailyUpdates } from '@/lib/queries/dailyUpdates';

export default function AIFeedClient() {
  const { data: feedData, isFetching, refetch, isLoading } = useDailyUpdates();

  return (
    <main className="w-full max-w-7xl mx-auto py-10 px-4 space-y-8">
      <FeedHeader refetch={refetch} isFetching={isFetching} />
      {isFetching && !isLoading && (
        <p className="text-center text-2xl text-gray-500 dark:text-white">Refreshing updates... </p>
      )}
      <FeedGrid feedData={feedData} />
      {isLoading && (
        <p className="text-center text-2xl text-gray-500 dark:text-white">Loading feed...</p>
      )}
    </main>
  );
}
