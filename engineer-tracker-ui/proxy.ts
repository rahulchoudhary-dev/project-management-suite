import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define role → route access mapping
const roleRoutes: Record<string, string[]> = {
  engineer: ['/engineer', '/agents-dashboard'],
  'project-manager': ['/pm', '/agents-dashboard'],
  'super-admin': ['/admin', '/agents-dashboard'],
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get('auth-token')?.value;
  const userRole = req.cookies.get('user-role')?.value;

  if (!userRole) {
    // No role found → redirect to login
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // 2. Check if this route is protected
  const protectedRoutes = Object.values(roleRoutes).flat();
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  if (!isProtected) {
    return NextResponse.next();
  }

  // 3. Check access permission
  const allowedRoutes = roleRoutes[userRole] || [];
  const hasAccess = allowedRoutes.some((route) => pathname.startsWith(route));

  if (!hasAccess) {
    // User role doesn’t have access → redirect or show forbidden page
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

// 4. Match only protected paths
export const config = {
  matcher: ['/engineer/:path*', '/pm/:path*', '/admin/:path*', '/agents-dashboard/:path*'],
};
