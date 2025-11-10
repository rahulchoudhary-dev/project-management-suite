'use client';
import { getCurrentUser } from '@/lib/auth';
import { useMyProjects } from '@/lib/queries/myProjects';

export default function PMHeader() {
  const user = getCurrentUser();
  const userId = user?.id;

  const { data: MyProjectList } = useMyProjects(userId);
  return (
    <header className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Creative Glu
            </span>{' '}
            — PM Dashboard
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Welcome, {user?.name ?? 'PM'} 👋. Manage projects and track tickets efficiently.
          </p>
        </div>

        <div className="inline-flex items-center rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 px-3 py-2 shadow-sm">
          <span className="text-sm text-primary font-medium">PM Tools</span>
        </div>
      </div>
    </header>
  );
}
