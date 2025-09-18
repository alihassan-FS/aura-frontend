import { z } from "zod";
import { Link } from "react-router-dom";
import { AuthForm } from "../components/AuthForm";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/layouts/AuthLayout";

const passwordValidation = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(
    /[^a-zA-Z0-9]/,
    "Password must contain at least one special character"
  );

const signupSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name is too long"),
    email: z.string().email("Please enter a valid email address"),
    password: passwordValidation,
    confirmPassword: z.string(),
    tenant_name: z
      .string()
      .min(2, "Company name must be at least 2 characters")
      .optional()
      .or(z.literal("")), // ✅ allow empty string
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const Signup = () => {
  const { signup, isLoading, error, clearError } = useAuth();

  const handleSubmit = async (data: z.infer<typeof signupSchema>) => {
    try {
      await signup(data);
    } catch (error) {
      // Error is handled in the store
    }
  };

  return (
    <AuthLayout>
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white dark:bg-gray-800 shadow sm:rounded-lg flex justify-center flex-1">
        {/* Left Panel - Form */}
        <div className="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl xl:text-3xl font-extrabold text-center dark:text-white">
              Join AURA
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-center">
              Create your account to get started
            </p>

            <div className="w-full mt-8">
              <AuthForm
                schema={signupSchema}
                onSubmit={handleSubmit}
                submitText="Sign up"
                isLoading={isLoading}
                error={error}
                onErrorDismiss={clearError}
              >
                {(methods) => (
                  <div className="space-y-6">
                    {" "}
                    {/* Added spacing container */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="dark:text-gray-300 text-sm font-medium"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        {...methods.register("name")}
                        error={methods.formState.errors.name?.message as string}
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="dark:text-gray-300 text-sm font-medium"
                      >
                        Email address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email"
                        {...methods.register("email")}
                        error={
                          methods.formState.errors.email?.message as string
                        }
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="password"
                        className="dark:text-gray-300 text-sm font-medium"
                      >
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        {...methods.register("password")}
                        error={
                          methods.formState.errors.password?.message as string
                        }
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="confirmPassword"
                        className="dark:text-gray-300 text-sm font-medium"
                      >
                        Confirm Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Confirm your password"
                        {...methods.register("confirmPassword")}
                        error={
                          methods.formState.errors.confirmPassword
                            ?.message as string
                        }
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="tenant_name"
                        className="dark:text-gray-300 text-sm font-medium"
                      >
                        Company Name (Optional)
                      </Label>
                      <Input
                        id="tenant_name"
                        type="text"
                        placeholder="Enter your company name"
                        {...methods.register("tenant_name")}
                        error={
                          methods.formState.errors.tenant_name
                            ?.message as string
                        }
                        className="dark:bg-gray-700 dark:text-white dark:border-gray-600 h-11"
                      />
                    </div>
                  </div>
                )}
              </AuthForm>
            </div>

            <div className="mt-8 text-center text-gray-600 dark:text-gray-300">
              <p>
                Already have an account?{" "}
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
