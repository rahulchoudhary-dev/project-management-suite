'use client';

import { ArrowLeftCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function BackButton() {
  const router = useRouter();

  return (
    <Button
      size="sm"
      onClick={() => router.back()}
      className="flex cursor-pointer items-center gap-2 rounded-lg shadow-md bg-gradient-to-r from-gray-600 to-gray-800 text-white hover:scale-105 transition-all"
    >
      <ArrowLeftCircle className="w-4 h-4" />
      Back
    </Button>
  );
}
