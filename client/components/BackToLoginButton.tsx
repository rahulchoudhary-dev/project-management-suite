'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BackToLoginButton() {
  return (
    <Link
      href="/login"
      className="
        flex items-center justify-end gap-2 mt-2 text-sm text-blue-400 
        hover:text-blue-300 transition-colors duration-200 
        hover:underline underline-offset-4
      "
    >
      <ArrowLeft className="h-4 w-4" />
      Back to Login
    </Link>
  );
}
