'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { ROUTES } from '@/constants/routes';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const user = getCurrentUser();

    const role = user?.role?.slug;

    switch (role) {
      case 'engineer':
        router.push(ROUTES.ENGINEER);
        break;
      case 'project-manager':
        router.push(ROUTES.PROJECT_MANAGER);
        break;
      case 'super-admin':
        router.push(ROUTES.SUPER_ADMIN);
        break;
      default:
        router.push('/login');
        break;
    }
  }, [router]);

  return null;
}
