'use client';
import { motion } from 'framer-motion';
import { FeedCard } from './FeedCard';

export default function FeedGrid({ feedData }: any) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {feedData?.map((item: any, idx: number) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25 }}
          className="group relative rounded-xl"
        >
          <FeedCard item={item} />
        </motion.div>
      ))}
    </div>
  );
}
