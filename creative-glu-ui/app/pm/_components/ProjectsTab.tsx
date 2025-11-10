import ProjectsListPage from '@/app/pm/projects';

export default function ProjectsTab() {
  return (
    <div className="w-full">
      <div className="rounded-2xl shadow-lg border border-border p-6 dark:bg-gray-900 bg-white/80 transition-all">
        <ProjectsListPage isPMDashboard={true} />
      </div>
    </div>
  );
}
