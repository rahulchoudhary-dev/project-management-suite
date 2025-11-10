import apiClient from './api-client';
import Cookies from 'js-cookie';
export interface Role {
  name: string;
  slug: string;
}

export interface User {
  id: string;
  name: string;
  role: Role | null;
  email?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authenticateUser = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await apiClient.post('/api/v1/auth/login', {
    email,
    password,
  });

  const data: any = response;

  if (typeof window !== 'undefined' && data && data.token) {
    // ✅ LocalStorage (for client UI convenience)
    localStorage.setItem('auth', JSON.stringify(data));
    localStorage.setItem('authToken', data.token);

    // ✅ Cookies (for server/middleware)
    Cookies.set('auth-token', data.token, { path: '/', secure: true });
    Cookies.set('user-role', data.user.role?.slug || '', {
      path: '/',
      secure: true,
    });
    Cookies.set('user-data', JSON.stringify(data.user), {
      path: '/',
      secure: true,
    });
  }

  return data;
};

// Get current user from localStorage (UI usage)
export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  try {
    const auth = localStorage.getItem('auth');
    if (!auth) return null;
    const { user } = JSON.parse(auth);
    return user || null;
  } catch {
    return null;
  }
};

// Remove user/token from localStorage + cookies
export const clearCurrentUser = () => {
  if (typeof window === 'undefined') return;

  localStorage.removeItem('auth');
  localStorage.removeItem('authToken');

  Cookies.remove('auth-token', { path: '/' });
  Cookies.remove('user-role', { path: '/' });
  Cookies.remove('user-data', { path: '/' });
};
