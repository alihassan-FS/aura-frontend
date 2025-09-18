import { z } from 'zod';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthLayout } from '@/layouts/AuthLayout';
import { useState, useEffect } from 'react';

const passwordValidation = z.string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^a-zA-Z0-9]/, 'Password must contain at least one special character');

const resetPasswordSchema = z.object({
  password: passwordValidation,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const ResetPassword = () => {
  const { resetPassword, isLoading, error, clearError } = useAuth();
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
    }
  }, [searchParams]);

  const handleSubmit = async (data: z.infer<typeof resetPasswordSchema>) => {
    try {
      await resetPassword(token, data.password);
      setIsSubmitted(true);
    } catch (error) {
      console.log('Error', error);
    }
  };

  if (!token) {
    return (
      <AuthLayout>
        <div className="max-w-screen-xl m-0 sm:m-10 bg-white dark:bg-gray-800 shadow sm:rounded-lg flex justify-center flex-1">
          <div className="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              
              <h1 className="text-2xl xl:text-3xl font-extrabold dark:text-white">
                Invalid Reset Link
              </h1>
              
              <p className="text-gray-600 dark:text-gray-300 mt-4">
                The password reset link is invalid or has expired. Please request a new reset link.
              </p>

              <div className="mt-8">
                <Link
                  to="/forgot-password"
                  className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Request New Link
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AuthLayout>
    );
  }

  if (isSubmitted) {
    return (
      <AuthLayout>
        <div className="max-w-screen-xl m-0 sm:m-10 bg-white dark:bg-gray-800 shadow sm:rounded-lg flex justify-center flex-1">
          <div className="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h1 className="text-2xl xl:text-3xl font-extrabold dark:text-white">
                Password Reset
              </h1>
              
              <p className="text-gray-600 dark:text-gray-300 mt-4">
                Your password has been successfully reset. You can now sign in with your new password.
              </p>

              <div className="mt-8">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white dark:bg-gray-800 shadow sm:rounded-lg flex justify-center flex-1">
        {/* Left Panel - Form */}
        <div className="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl xl:text-3xl font-extrabold text-center dark:text-white">
              Reset Password
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-center">
              Enter your new password below
            </p>
            
            <div className="w-full mt-8">
              <AuthForm
                schema={resetPasswordSchema}
                onSubmit={handleSubmit}
                submitText="Reset Password"
                isLoading={isLoading}
                error={error}
                onErrorDismiss={clearError}
              >
                {(methods) => (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="dark:text-gray-300 text-sm font-medium">
                        New Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Enter your new password"
                        {...methods.register('password')}
                        error={methods.formState.errors.password?.message as string}
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="dark:text-gray-300 text-sm font-medium">
                        Confirm Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Confirm your new password"
                        {...methods.register('confirmPassword')}
                        error={methods.formState.errors.confirmPassword?.message as string}
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                  </div>
                )}
              </AuthForm>
            </div>

            <div className="mt-8 text-center text-gray-600 dark:text-gray-300">
              <p>
                Remember your password?{' '}
                <Link
                  to="/login"
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Illustration */}
        <div className="flex-1 bg-blue-50 dark:bg-blue-900/20 text-center hidden lg:flex rounded-r-lg">
          <div
            className="m-12 xl:m-16 w-full bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://storage.googleapis.com/devitary-image-host.appspot.com/15848031292911696601-undraw_designer_life_w96d.svg')`,
            }}
          />
        </div>
      </div>
    </AuthLayout>
  );
};