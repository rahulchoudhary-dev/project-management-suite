'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import { useSuccessToast, useErrorToast } from '@/hooks/use-toast';
import { useResetPassword } from '@/lib/queries/authOtp';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export default function ResetPasswordForm({ email, resetToken }: any) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const { mutateAsync: resetPasswordMutate } = useResetPassword();

  useEffect(() => {
    if (!resetToken) {
      router.push('/login');
    }
  }, [resetToken]);

  const formik = useFormik({
    initialValues: { password: '', confirmPassword: '' },
    validationSchema: Yup.object({
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm Password is required'),
    }),
    onSubmit: async (values) => {
      try {
        await resetPasswordMutate({ email, newPassword: values.password, resetToken });
        successToast('Password updated successfully!');
        router.push('/login');
      } catch (error: any) {
        errorToast(error?.response?.data?.message || 'Failed to reset password');
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4">
      {/* Password */}
      <Label>New Password</Label>
      <div className="relative">
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter new password"
          {...formik.getFieldProps('password')}
          className="bg-white/10 text-white border-white/20 pr-10"
        />
        <span
          className="absolute right-3 top-2 cursor-pointer"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </span>
      </div>
      {formik.touched.password && formik.errors.password && (
        <p className="text-red-500 text-sm">{formik.errors.password}</p>
      )}

      <Label>Confirm Password</Label>
      <div className="relative">
        <Input
          type={showConfirm ? 'text' : 'password'}
          placeholder="Confirm password"
          {...formik.getFieldProps('confirmPassword')}
          className="bg-white/10 text-white border-white/20 pr-10"
        />
        <span
          className="absolute right-3 top-2 cursor-pointer"
          onClick={() => setShowConfirm(!showConfirm)}
        >
          {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
        </span>
      </div>
      {formik.touched.confirmPassword && formik.errors.confirmPassword && (
        <p className="text-red-500 text-sm">{formik.errors.confirmPassword}</p>
      )}

      <Button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 cursor-pointer"
        disabled={!formik.isValid || formik.isSubmitting}
      >
        {formik.isSubmitting ? 'Resetting...' : 'Reset Password'}
      </Button>
    </form>
  );
}
