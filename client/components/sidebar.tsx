'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LogOut, Code } from 'lucide-react';
import { clearCurrentUser, getCurrentUser } from '@/lib/auth';
import { ThemeToggle } from './theme-toggle';
import SidebarNav from './SidebarNav';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const user = getCurrentUser();
  console.log('user in sidebar', user);

  const handleLogout = () => {
    clearCurrentUser();
    window.location.href = '/login';
  };

  return (
    <div
      className={cn(
        'flex flex-col fixed top-0 left-0 h-screen bg-sidebar border-r border-sidebar-border dark:border-r dark:border-gray-500',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
              <Code className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sidebar-foreground bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                Creative Glu
              </span>
              <span className="text-xs text-muted-foreground -mt-1">Task Tracker</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1">
          <ThemeToggle />
        </div>
      </div>

      {/* Navigation */}
      <SidebarNav />

      {/* User Info & Logout */}
      <div className="p-4">
        {!collapsed && user && (
          <div className="mb-3 p-4 border-b border-sidebar-border dark:border-b dark:border-gray-500">
            <p className="text-sm font-medium text-sidebar-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">
              {user?.role && user.role.name}
            </p>
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="w-full  cursor-pointer justify-start text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />

          {!collapsed && <span className="ml-3">Logout</span>}
        </Button>
      </div>
    </div>
  );
}
