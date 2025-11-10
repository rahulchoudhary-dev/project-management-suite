import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

// --- SEND OTP ---
async function sendOtp(payload: { email: any }) {
  const res = await apiClient.post('/api/v1/auth/send-otp', payload);
  return res.data;
}

export function useSendOtp() {
  return useMutation({
    mutationFn: sendOtp,
    onError: (error: any) => {
      console.error('Send OTP failed:', error?.response?.data || error.message);
    },
  });
}

// --- VERIFY OTP ---
async function verifyOtp(payload: { email: string; otp: string }) {
  const res = await apiClient.post('/api/v1/auth/verify-otp', payload);
  return res.data;
}

export function useVerifyOtp() {
  return useMutation({
    mutationFn: verifyOtp,
    onError: (error: any) => {
      console.error('Verify OTP failed:', error?.response?.data || error.message);
    },
  });
}

async function resetPassword(payload: { email: string; newPassword: string; resetToken: string }) {
  const res = await apiClient.post('/api/v1/auth/reset-password', payload);
  return res.data;
}

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
    onError: (error: any) => {
      console.error('Reset Password failed:', error?.response?.data || error.message);
    },
  });
}
