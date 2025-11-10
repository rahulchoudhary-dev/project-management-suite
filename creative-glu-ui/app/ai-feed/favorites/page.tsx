'use client';

import FeedGrid from '../_components/FeedGrid';
import { useFavoriteFeeds } from '@/lib/queries/favorite';
import { Sidebar } from '@/components/sidebar';
import FavoritesHeader from '../_components/FavoritesHeader';

export default function AIFeedClient() {
  const { data: favoriteFeedData, isFetching, refetch, isLoading } = useFavoriteFeeds();

  return (
    <div className="flex dark:bg-gray-900 bg-white min-h-screen">
      <Sidebar />

      <main className="w-full max-w-7xl mx-auto py-10 px-4 space-y-8">
        <FavoritesHeader {...{ isFetching, refetch, isLoading }} />

        {isLoading && (
          <p className="text-center text-2xl text-gray-500 dark:text-white">
            Loading your favorite feeds...
          </p>
        )}

        {!isLoading && isFetching && (
          <p className="text-center text-2xl text-gray-500 dark:text-white">
            Refreshing your favorites...
          </p>
        )}

        {!isLoading && !isFetching && favoriteFeedData?.length === 0 && (
          <p className="text-center text-2xl text-gray-500 dark:text-white">
            You haven’t saved any favorites yet ⭐
            <br />
            <span className="text-sm text-gray-400">
              Save feeds from the AI Feed page and they will appear here.
            </span>
          </p>
        )}

        {favoriteFeedData?.length > 0 && <FeedGrid feedData={favoriteFeedData} />}
      </main>
    </div>
  );
}
