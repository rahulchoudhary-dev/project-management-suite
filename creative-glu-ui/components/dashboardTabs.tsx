'use client';

import { TabsList } from '@/components/ui/tabs';
import TabButton from '@/components/TabButton';
import { APP_TABS, APP_TABS_LABEL } from '@/constants';
import { Briefcase } from 'lucide-react';

const tabItems = [
  {
    value: APP_TABS.PROJECTS,
    label: APP_TABS_LABEL.PROJECTS,
    icon: Briefcase,
  },
  {
    value: APP_TABS.TICKETS,
    label: APP_TABS_LABEL.TICKETS,
    icon: Briefcase,
  },
  {
    value: APP_TABS.MILESTONES,
    label: APP_TABS_LABEL.MILESTONES,
    icon: Briefcase,
  },
];

export default function DashboardTabs() {
  return (
    <TabsList className="grid w-full grid-cols-3 gap-5 dark:bg-gray-800/70 border border-border rounded-lg">
      {tabItems.map(({ value, label, icon: Icon }) => (
        <TabButton key={value} value={value} icon={<Icon className="w-4 h-4" />} label={label} />
      ))}
    </TabsList>
  );
}
