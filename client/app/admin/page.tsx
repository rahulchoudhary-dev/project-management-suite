'use client';

import { useEffect, useState } from 'react';

import { Sidebar } from '@/components/sidebar';
import Header from './_components/header';
import AdminDashboardTabs from './_components/AdminDashboardTabs';

import ProjectsSection from './_components/projects-sections';
import UsersSection from './_components/users-section';
import SettingsSection from './_components/settings-section';

import { Tabs, TabsContent } from '@/components/ui/tabs';
import TicketsContainer from '@/components/TicketsContainer';

import { useProjectsQuery } from '@/lib/queries/projects';
import { useGetPMTicketsByUserId } from '@/lib/queries/getTicketsByUserId';
import { useTicketsQuery } from '@/hooks/useTicketsQuery';

import { APP_TABS } from '@/constants';

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);

  const [projectPage, setProjectPage] = useState({
    page: 1,
    limit: 100,
    q: '',
    status: undefined as number | undefined,
  });

  const { data: allProjects } = useProjectsQuery(projectPage);
  const { ticketQuery, setTicketQuery } = useTicketsQuery('', allProjects);

  const {
    data: tickets,
    isLoading,
    error,
    refetch: refetchTickets,
  } = useGetPMTicketsByUserId(ticketQuery);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <Header />

          <Tabs defaultValue={APP_TABS.PROJECTS} className="space-y-6">
            <AdminDashboardTabs />

            <TabsContent value={APP_TABS.PROJECTS}>
              <ProjectsSection />
            </TabsContent>

            <TabsContent value={APP_TABS.USERS}>
              <UsersSection />
            </TabsContent>

            <TabsContent value={APP_TABS.SETTINGS}>
              <SettingsSection />
            </TabsContent>

            <TabsContent value={APP_TABS.TICKETS} className="space-y-6">
              <div className="rounded-2xl shadow-lg border border-border p-6 dark:bg-gray-800">
                <TicketsContainer
                  pageData={ticketQuery}
                  setPageData={setTicketQuery}
                  tickets={tickets}
                  error={error}
                  isLoading={isLoading}
                  refetchTickets={refetchTickets}
                  projectsList={allProjects?.data?.projects}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
