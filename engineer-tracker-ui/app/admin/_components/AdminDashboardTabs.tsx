'use client';

import TabButton from '@/components/TabButton';
import { TabsList } from '@/components/ui/tabs';
import { APP_TABS, APP_TABS_LABEL } from '@/constants';
import { Briefcase, Users, Settings, TicketIcon } from 'lucide-react';

const tabItems = [
  { value: APP_TABS.PROJECTS, label: APP_TABS_LABEL.PROJECTS, icon: Briefcase },
  { value: APP_TABS.USERS, label: APP_TABS_LABEL.USERS, icon: Users },
  { value: APP_TABS.TICKETS, label: APP_TABS_LABEL.TICKETS, icon: TicketIcon },
  { value: APP_TABS.SETTINGS, label: APP_TABS_LABEL.SETTINGS, icon: Settings },
];

export default function AdminDashboardTabs() {
  return (
    <TabsList className="grid w-full grid-cols-4 gap-5 dark:bg-gray-800 rounded-lg">
      {tabItems.map(({ value, label, icon: Icon }) => (
        <TabButton key={value} value={value} icon={<Icon className="w-4 h-4" />} label={label} />
      ))}
    </TabsList>
  );
}
