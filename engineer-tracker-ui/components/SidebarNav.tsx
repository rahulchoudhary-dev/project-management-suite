'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/constants';

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 p-4 space-y-2 border-t border-border/50 dark:border-gray-700 overflow-y-auto">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all duration-300 group',
              'hover:bg-accent hover:text-accent-foreground',
              isActive
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg'
                : 'bg-transparent text-foreground'
            )}
          >
            <Icon
              className={cn(
                'w-5 h-5 transition-all',
                isActive ? 'text-white' : 'text-muted-foreground group-hover:text-primary'
              )}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
