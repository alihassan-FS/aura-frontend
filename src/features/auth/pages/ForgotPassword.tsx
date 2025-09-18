import { z } from 'zod';
import { Link } from 'react-router-dom';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthLayout } from '@/layouts/AuthLayout';
import { useState } from 'react';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const ForgotPassword = () => {
  const { forgotPassword, isLoading, error, clearError } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (data: z.infer<typeof forgotPasswordSchema>) => {
    try {
      await forgotPassword(data.email);
      setIsSubmitted(true);
    } catch (error) {
      console.log("Error in forgetPassword", error)
    }
  };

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
                Check your email
              </h1>
              
              <p className="text-gray-600 dark:text-gray-300 mt-4">
                We've sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.
              </p>

              <div className="mt-8 space-y-4 w-full">
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Return to Login
                </Link>
                
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Didn't receive the email?{' '}
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                  >
                    Try again
                  </button>
                </p>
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
              Forgot Password
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-center">
              Enter your email address and we'll send you a link to reset your password
            </p>
            
            <div className="w-full mt-8">
              <AuthForm
                schema={forgotPasswordSchema}
                onSubmit={handleSubmit}
                submitText="Send Reset Link"
                isLoading={isLoading}
                error={error}
                onErrorDismiss={clearError}
              >
                {(methods) => (
                  <div className="space-y-2">
                    <Label htmlFor="email" className="dark:text-gray-300 text-sm font-medium">
                      Email address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      {...methods.register('email')}
                      error={methods.formState.errors.email?.message as string}
                      className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                    />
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