'use client';

import { usePathname } from 'next/navigation';
import Footer from './ui/footer';

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const noSidebarRoutes = [
    '/login',
    '/auth/login',
    '/agents-dashboard',
    '/forgot-password',
    '/reset-password',
  ];

  const mainMarginClass = noSidebarRoutes.includes(pathname) ? 'ml-0' : 'ml-64';
  // const showFooter = !noSidebarRoutes.includes(pathname); // Footer only on routes not in the array

  return (
    <main className={`flex-1 main-content ${mainMarginClass}`}>
      {children}
      {/* {showFooter && <Footer />} */}
    </main>
  );
}
