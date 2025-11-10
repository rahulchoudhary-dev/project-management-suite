'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Sparkles, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { authenticateUser, clearCurrentUser } from '@/lib/auth';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import { loginValidationSchema } from '@/validation/loginSchema';

import { ROUTES } from '@/constants/routes';
import { LoginFormValues } from '@/types/auth.types';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const handleSubmit = async (
    values: LoginFormValues,
    { setSubmitting }: FormikHelpers<LoginFormValues>
  ) => {
    setIsLoading(true);
    setAuthError('');

    try {
      const auth = await authenticateUser(values.email, values.password);

      if (auth) {
        successToast('Login successful!');

        const roleSlug = auth.user?.role?.slug;

        switch (roleSlug) {
          case 'engineer':
            router.push(ROUTES.ENGINEER);
            break;
          case 'project-manager':
            router.push(ROUTES.PROJECT_MANAGER);
            break;
          case 'super-admin':
            router.push(ROUTES.SUPER_ADMIN);
            break;
          default:
            router.push(ROUTES.LOGIN);
        }
      } else {
        clearCurrentUser();
        setAuthError('Invalid email or password');
      }
    } catch (err) {
      console.error('[v0] Login error:', err);
      errorToast('Login failed. Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full max-w-md z-10"
    >
      <Card className="bg-[#111] backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6">
        <CardHeader className="text-center space-y-2">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>

          <CardTitle className="text-3xl font-extrabold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Creative Glu
            </span>
          </CardTitle>

          <CardDescription className="text-gray-300 text-base">
            Login to access your <strong>n8n AI Agents.</strong> and{' '}
            <strong>Glu Agents Project Management</strong> application.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Formik<LoginFormValues>
            initialValues={{ email: '', password: '' }}
            validationSchema={loginValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                <div>
                  <Label htmlFor="email" className="text-gray-200 mb-2">
                    Email
                  </Label>
                  <Field
                    as={Input}
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="bg-white/10 text-white placeholder:text-gray-400 border border-white/20 focus:border-purple-500 h-12 rounded-lg"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-sm text-red-400 mt-1"
                  />
                </div>

                <div className="relative">
                  <Label htmlFor="password" className="text-gray-200 mb-2 block">
                    Password
                  </Label>
                  <div className="relative">
                    <Field
                      as={Input}
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      className="bg-white/10 text-white placeholder:text-gray-400 border border-white/20 focus:border-purple-500 h-12 rounded-lg pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-sm text-red-400 mt-1"
                  />
                </div>

                {authError && (
                  <Alert variant="destructive" className="bg-red-600/20">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{authError}</AlertDescription>
                  </Alert>
                )}
                {/* Forgot Password Link */}
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => router.push('/forgot-password')}
                    className="cursor-pointer text-sm text-purple-400 hover:text-pink-400 transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isLoading}
                  className="w-full bg-gradient-to-r cursor-pointer from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white h-12 rounded-lg font-semibold shadow-lg transition-all duration-300"
                >
                  {isSubmitting || isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </motion.div>
  );
}
