'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Heart, Bookmark, BookmarkCheck, ArrowUpRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAddFavorite, useRemoveFavorite } from '@/lib/queries/favorite';
import { useInfoToast, useSuccessToast } from '@/hooks/use-toast';
import { usePathname } from 'next/navigation';

export function FeedCard({ item }: any) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const successToast = useSuccessToast();
  const infoToast = useInfoToast();
  const pathName = usePathname();

  const isFavoritesPage = pathName.includes('/ai-feed/favorites');

  const { mutateAsync: addToFavoriteMutation, isPending } = useAddFavorite();
  const { mutateAsync: removeFromFavoriteMutation, isPending: isRemoving } = useRemoveFavorite();

  const handleSaveFavorite = async () => {
    try {
      await addToFavoriteMutation(item.id);
      setSaved(true);
      successToast('Added to your favorites!');
    } catch (err) {
      console.error('err', err);
      infoToast(err?.response?.data?.error || 'Failed to add to favorites');
    }
  };

  const handleRemoveFavorite = async () => {
    try {
      await removeFromFavoriteMutation(item.id);
      successToast('✅ Removed from your favorites!');
    } catch (err) {
      console.error('err', err);
      successToast(err?.response?.data?.error || 'Failed to remove from favorites');
    }
  };
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.25 }}
      className="group relative rounded-xl"
    >
      <Card className="bg-background/70 dark:bg-background/50 backdrop-blur-xl border rounded-xl group-hover:border-violet-500/60 transition-all duration-300">
        <div className="inset-0 bg-gradient-to-br from-violet-500/10 via-blue-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 blur-xl transition" />

        <CardHeader className="pb-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-200">
            {item.category}
          </span>
          <CardTitle className="text-lg font-semibold mt-2 leading-tight line-clamp-2">
            {item.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-3">{item.summary}</p>

          <ul className="text-xs list-disc ml-4 text-muted-foreground space-y-1">
            {item.key_points?.map((p: any, i: number) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <div className="flex justify-end gap-2 pt-2 pr-1">
            <button
              onClick={() => setLiked(!liked)}
              className="p-2 rounded-full hover:bg-pink-500/20 transition"
            >
              <Heart
                className={`w-5 h-5 ${liked ? 'text-pink-600 fill-pink-600' : 'text-pink-500'}`}
              />
            </button>
            {!isFavoritesPage && (
              <button
                onClick={handleSaveFavorite}
                disabled={isPending || saved}
                className="p-2 cursor-pointer rounded-full hover:bg-yellow-400/20 transition disabled:opacity-50"
              >
                {isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin text-yellow-500" />
                ) : saved ? (
                  <BookmarkCheck className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ) : (
                  <Bookmark className="w-5 h-5 text-yellow-500" />
                )}
              </button>
            )}

            {isFavoritesPage && (
              <button
                onClick={handleRemoveFavorite}
                disabled={isRemoving}
                className="p-2 rounded-full hover:bg-red-400/20 transition disabled:opacity-50"
              >
                {isRemoving ? (
                  <Loader2 className="w-5 h-5 animate-spin text-red-500" />
                ) : (
                  <BookmarkCheck className="w-5 h-5 text-red-500 fill-red-500" />
                )}
              </button>
            )}
          </div>
        </CardContent>
        <Link
          href={item.source}
          target="_blank"
          className="mt-2 w-36 text-center py-2 px-3 mx-8 text-xs font-medium  
            bg-violet-600 text-white rounded-lg
            hover:bg-violet-700 hover:scale-[1.02] active:scale-[0.98]
            transition flex items-center justify-center gap-1"
        >
          Read More <ArrowUpRight className="w-4 h-4" />
        </Link>
      </Card>
    </motion.div>
  );
}
