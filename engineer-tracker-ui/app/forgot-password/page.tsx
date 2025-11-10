'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ResetPasswordForm from './_components/ResetPasswordForm';
import EmailStep from './_components/EmailStep';
import OtpStep from './_components/OtpStep';
import { FORGOT_PASSWORD_STEPS, FORGOT_PASSWORD_TEXT } from '@/constants';
import BackToLoginButton from '@/components/BackToLoginButton';
import { motion } from 'framer-motion';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [step, setStep] = useState<
    (typeof FORGOT_PASSWORD_STEPS)[keyof typeof FORGOT_PASSWORD_STEPS]
  >(FORGOT_PASSWORD_STEPS.EMAIL);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-6"
      >
        <Card className="bg-white/5 backdrop-blur-md border border-white/20 text-white shadow-lg rounded-2xl overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-extrabold tracking-tight text-white text-center">
              {step === FORGOT_PASSWORD_STEPS.EMAIL && FORGOT_PASSWORD_TEXT.TITLE_EMAIL}
              {step === FORGOT_PASSWORD_STEPS.OTP && FORGOT_PASSWORD_TEXT.TITLE_OTP}
              {step === FORGOT_PASSWORD_STEPS.RESET && FORGOT_PASSWORD_TEXT.TITLE_RESET}
            </CardTitle>

            <CardDescription className="text-gray-300 text-center mt-1 text-sm">
              {step === FORGOT_PASSWORD_STEPS.EMAIL && FORGOT_PASSWORD_TEXT.DESC_EMAIL}
              {step === FORGOT_PASSWORD_STEPS.OTP && `${FORGOT_PASSWORD_TEXT.DESC_OTP}${email}`}
              {step === FORGOT_PASSWORD_STEPS.RESET && FORGOT_PASSWORD_TEXT.DESC_RESET}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {step === FORGOT_PASSWORD_STEPS.EMAIL && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <EmailStep email={email} setEmail={setEmail} setStep={setStep} />
              </motion.div>
            )}

            {step === FORGOT_PASSWORD_STEPS.OTP && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <OtpStep email={email} setStep={setStep} setResetToken={setResetToken} />
              </motion.div>
            )}

            {step === FORGOT_PASSWORD_STEPS.RESET && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <ResetPasswordForm email={email} resetToken={resetToken} />
              </motion.div>
            )}

            <div className="mt-2 text-center">
              <BackToLoginButton />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
