'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { Loader2 } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import TicketDetailsModal from '@/components/TicketDetailsModal';

export default function SharedTicketPage() {
  const params = useParams();
  const router = useRouter();
  const key = params?.key;
  const keyParam = Array.isArray(key) ? key[0] : key;
  const [ticket, setTicket] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any | null>(null);

  // Fetch user data
  useEffect(() => {
    const loadUser = () => {
      try {
        const currentUser = getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    loadUser();
  }, []);

  // Fetch ticket data
  useEffect(() => {
    const fetchTicket = async () => {
      if (!keyParam) return;

      try {
        const response = await apiClient.get(
          `/api/v1/tickets/key/${encodeURIComponent(String(keyParam))}`
        );
        const t = response?.data || response?.data?.data || response;
        if (response && response?.data) setTicket(response.data);
        else if (response?.data) setTicket(response.data);
        else if (t) setTicket(t);
      } catch (err: any) {
        console.error('Failed to fetch shared ticket', err);
        setError(err?.response?.data?.error || err?.message || 'Failed to load ticket');
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [keyParam]);

  if (loading)
    return (
      <div className="p-10 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading ticket...
      </div>
    );

  if (error)
    return (
      <div className="p-10 text-center text-destructive">
        <p>{error}</p>
        <p className="text-sm text-muted-foreground mt-2">
          The ticket may be private or removed. Try logging in to view more details.
        </p>
      </div>
    );

  if (!ticket)
    return <div className="p-10 text-center text-muted-foreground">Ticket not found.</div>;

  const handleClose = () => {
    if (!user) {
      router.push('/login');
      return;
    }

    const roleSlug = user.role?.slug;
    switch (roleSlug) {
      case 'super-admin':
        router.push('/admin');
        break;
      case 'project-manager':
        router.push('/pm');
        break;
      case 'engineer':
        router.push('/engineer');
        break;
      default:
        router.push('/login');
    }
  };

  return (
    <div className="p-6">
      <TicketDetailsModal open={true} onOpenChange={handleClose} ticket={ticket} />
    </div>
  );
}
