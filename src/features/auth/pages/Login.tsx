import { z } from 'zod';
import { Link } from 'react-router-dom';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthLayout } from '@/layouts/AuthLayout';


const passwordValidation = z.string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^a-zA-Z0-9]/, 'Password must contain at least one special character');


const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: passwordValidation,
});

export const Login = () => {
  const { login, isLoading, error, clearError } = useAuth();

  const handleSubmit = async (data: z.infer<typeof loginSchema>) => {
    try {
      await login(data);
    } catch (error) {
      console.log('Error', error);
    }
  };

  return (
    <AuthLayout>
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white dark:bg-gray-800 shadow sm:rounded-lg flex justify-center flex-1">
        {/* Left Panel - Form */}
        <div className="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl xl:text-3xl font-extrabold text-center dark:text-white">
              Welcome to AURA
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-center">
              Sign in to your account
            </p>
            
            <div className="w-full mt-8">
              <AuthForm
                schema={loginSchema}
                onSubmit={handleSubmit}
                submitText="Sign in"
                isLoading={isLoading}
                error={error}
                onErrorDismiss={clearError}
              >
                {(methods) => (
                  <>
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
                    
                    <div className="space-y-2 mt-6"> {/* Increased spacing and added container */}
                      <Label htmlFor="password" className="dark:text-gray-300 text-sm font-medium">
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        {...methods.register('password')}
                        error={methods.formState.errors.password?.message as string}
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                  </>
                )}
              </AuthForm>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
              >
                Forgot your password?
              </Link>
            </div>

            <div className="mt-6 text-center text-gray-600 dark:text-gray-300">
              <p>
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                >
                  Sign up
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