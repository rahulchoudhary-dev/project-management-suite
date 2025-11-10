import { Sidebar } from '@/components/sidebar';
import AIFeedClient from './_components/AIFeedClient';

export default function AIFeedSection() {
  return (
    <div className="flex dark:bg-gray-900 bg-white min-h-screen">
      <Sidebar />
      <main className="w-full max-w-7xl mx-auto py-1 px-4 space-y-8">
        <AIFeedClient />
      </main>
    </div>
  );
}
