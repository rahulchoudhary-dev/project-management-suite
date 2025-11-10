'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useSuccessToast, useErrorToast } from '@/hooks/use-toast';
import { useSendOtp } from '@/lib/queries/authOtp';
import type { EmailStepProps } from './types';

export default function EmailStep({ email, setEmail, setStep }: EmailStepProps) {
  const [loading, setLoading] = useState(false);

  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const { mutateAsync: sendOtp } = useSendOtp();

  const handleSendOtp = async () => {
    try {
      setLoading(true);
      await sendOtp({ email });

      successToast('OTP sent successfully!');
      setStep('otp');
    } catch (err: any) {
      errorToast(err?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Label>Email</Label>
      <Input
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="bg-white/10 text-white border-white/20"
      />

      <Button
        className="w-full bg-purple-600 hover:bg-purple-700 cursor-pointer"
        onClick={handleSendOtp}
        disabled={!email || loading}
      >
        {loading ? 'Sending...' : 'Send OTP'}
      </Button>
    </div>
  );
}
