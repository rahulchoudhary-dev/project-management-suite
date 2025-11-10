'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { getCurrentUser } from '@/lib/auth';

import ProjectsListPage from '../pm/projects';
import MilestonesPage from '../pm/_components/milestone';

import TicketsContainer from '@/components/TicketsContainer';
import DashboardTabs from '../../components/dashboardTabs';

import { useGetTicketsByUserId } from '@/lib/queries/getTicketsByUserId';
import { useMyProjects } from '@/lib/queries/myProjects';

import Header from './_components/Header';
import { APP_TABS } from '@/constants';
import { useTicketsQuery } from '@/hooks/useTicketsQuery';

export default function EngineerPage() {
  const user = getCurrentUser();
  const [mounted, setMounted] = useState(false);
  const [userId, setUserId] = useState<number | string | null>(null);
  const { data: userProjects } = useMyProjects(userId);

  const { ticketQuery, setTicketQuery } = useTicketsQuery(userId, userProjects);

  const {
    data: tickets,
    isLoading,
    error,
    refetch: refetchTickets,
  } = useGetTicketsByUserId(ticketQuery);

  useEffect(() => {
    if (!user) return;
    setUserId(user.id);
    setTicketQuery((prev) => ({ ...prev, userId: user.id }));
    setMounted(true);
  }, [user]);

  if (!mounted) return null;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <Header />

          <Tabs
            defaultValue={APP_TABS.PROJECTS}
            onValueChange={(tab) => {
              if (tab === APP_TABS.TICKETS) refetchTickets();
            }}
          >
            <DashboardTabs />
            <TabsContent value={APP_TABS.PROJECTS} className="space-y-6">
              <div className="rounded-2xl shadow-lg border border-border p-6 dark:bg-gray-800">
                <ProjectsListPage isPMDashboard={false} />
              </div>
            </TabsContent>
            <TabsContent value={APP_TABS.TICKETS} className="space-y-6">
              <div
                className="rounded-2xl shadow-lg border border-border p-6 
                  bg-gradient-to-br from-primary/5 to-background/80 dark:bg-gray-800 
                  dark:from-transparent dark:to-transparent"
              >
                <TicketsContainer
                  pageData={ticketQuery}
                  setPageData={setTicketQuery}
                  tickets={tickets}
                  error={error}
                  isLoading={isLoading}
                  refetchTickets={refetchTickets}
                  projectsList={userProjects}
                />
              </div>
            </TabsContent>

            <TabsContent value={APP_TABS.MILESTONES}>
              <MilestonesPage />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
