import { useState, useEffect } from 'react';

export function useBootstrapUser() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('auth');
      if (stored) {
        try {
          const { token, user } = JSON.parse(stored);
          setUser(user);
          setToken(token);
        } catch {}
      }
      setLoading(false);
    }
  }, []);

  const saveAuth = (data: any) => {
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('auth', JSON.stringify(data));
  };

  const clearAuth = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth');
  };

  return { user, token, loading, saveAuth, clearAuth };
}
