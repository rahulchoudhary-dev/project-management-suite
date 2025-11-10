'use client';

import { Button } from '@/components/ui/button';
import { useSuccessToast, useErrorToast } from '@/hooks/use-toast';
import { useVerifyOtp, useSendOtp } from '@/lib/queries/authOtp';
import { useState } from 'react';
import OtpInput from 'react-otp-input';

export default function OtpStep({ email, setStep, setResetToken }: any) {
  const [otp, setOtp] = useState('');

  const { mutateAsync: verifyOtpMutate, isPending } = useVerifyOtp();
  const { mutateAsync: resendOtp } = useSendOtp();

  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const handleVerifyOtp = async () => {
    try {
      if (otp.length !== 4) return errorToast('Enter 4 digit OTP');

      const res = await verifyOtpMutate({ email, otp });
      console.log('res', res);
      if (!res?.token) {
        return errorToast('Token not received, please try again!');
      }

      setResetToken(res.token);

      successToast('OTP verified successfully!');
      setStep('reset');
    } catch (err: any) {
      errorToast(err?.response?.data?.error || 'Invalid OTP');
    }
  };
  return (
    <div className="space-y-6">
      <OtpInput
        value={otp}
        onChange={setOtp}
        numInputs={4}
        shouldAutoFocus
        renderInput={(props) => <input {...props} />}
        containerStyle="flex gap-2"
        inputStyle={{
          width: '56px',
          height: '56px',
          borderRadius: '8px',
          background: '#111',
          color: '#fff',
          fontSize: '20px',
          textAlign: 'center',
          border: '1px solid #444',
          marginRight: '20px',
          justifyContent: 'center',
          alignContent: 'center',
          marginLeft: '10px',
        }}
      />

      <Button
        className={`w-full bg-green-600 hover:bg-green-700 
    ${otp.length !== 4 || isPending ? 'cursor-none opacity-50' : 'cursor-pointer'}`}
        onClick={handleVerifyOtp}
        disabled={otp.length !== 4 || isPending}
      >
        {isPending ? 'Verifying...' : 'Verify OTP'}
      </Button>

      {/* <button
        className="text-sm text-blue-400 hover:underline cursor-pointer"
        onClick={() => resendOtp({ email })}
      >
        Resend OTP
      </button> */}
    </div>
  );
}
