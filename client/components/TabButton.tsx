'use client';

import { TabsTrigger } from '@/components/ui/tabs';
import { ReactNode } from 'react';

interface TabButtonProps {
  value: string;
  icon: ReactNode;
  label: string;
  className?: string;
}

export default function TabButton({ value, icon, label, className = '' }: TabButtonProps) {
  return (
    <TabsTrigger value={value} className={`flex items-center gap-2 cursor-pointer ${className}`}>
      {icon}
      <span>{label}</span>
    </TabsTrigger>
  );
}
