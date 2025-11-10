export type ForgotPasswordStep = 'email' | 'otp' | 'reset';

export interface EmailStepProps {
  email: string;
  setEmail: (value: string) => void;
  setStep: (step: ForgotPasswordStep) => void;
}

export interface OtpStepProps {
  email: string;
  otpValue: string;
  setResetToken: any;
  setOtpValue: (value: string) => void;
  setStep: (step: ForgotPasswordStep) => void;
}

export interface ResetPasswordStepProps {
  email: string;
  newPassword: string;
  confirmPassword: string;
  setNewPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
  setStep: (step: ForgotPasswordStep) => void;
}

export interface ForgotPasswordContainerProps {
  initialEmail?: string;
}
