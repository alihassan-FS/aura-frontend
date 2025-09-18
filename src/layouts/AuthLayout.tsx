import { type ReactNode } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div
      className={`
        min-h-screen flex items-center justify-center transition-colors duration-300
        bg-gradient-to-br from-blue-50 to-indigo-50
        dark:bg-gray-900 dark:from-gray-900 dark:to-gray-800
      `}
    >
      {/* Theme Switcher */}
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      {/* Auth content wrapper */}
      <div className="w-full max-w-4xl">
        {children}
      </div>
    </div>
  );
};
