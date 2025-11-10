import { Sidebar } from '@/components/sidebar';
import PMHeader from './_components/PMHeader';
import PMTabs from './_components/PMTabs';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default async function PMPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <PMHeader />
        <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
          <PMTabs />
        </Suspense>
      </div>
    </div>
  );
}
