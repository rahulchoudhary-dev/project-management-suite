'use client';

import { Tabs, TabsContent } from '@/components/ui/tabs';
import ProjectsTab from './ProjectsTab';
import TicketsTab from './TicketsTab';
import { getCurrentUser } from '@/lib/auth';
import { useMyProjects } from '@/lib/queries/myProjects';
import MilestonesPage from './milestone';
import { APP_TABS } from '@/constants';
import DashboardTabs from '../../../components/dashboardTabs';

export default function PMTabs() {
  const user = getCurrentUser();
  const userId = user?.id;
  const { data: MyProjectList } = useMyProjects(userId);
  return (
    <Tabs defaultValue={APP_TABS.PROJECTS} className="mt-6">
      <DashboardTabs />
      <div className="mt-6 space-y-6">
        <TabsContent value={APP_TABS.PROJECTS}>
          <ProjectsTab />
        </TabsContent>
        <TabsContent value={APP_TABS.TICKETS}>
          <TicketsTab userId={userId} MyProjectList={MyProjectList} />
        </TabsContent>
        <TabsContent value={APP_TABS.MILESTONES}>
          <MilestonesPage />
        </TabsContent>
      </div>
    </Tabs>
  );
}
