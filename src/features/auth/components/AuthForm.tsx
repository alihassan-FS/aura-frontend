import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { ErrorAlert } from "@/components/ui/error-alert";

interface AuthFormProps {
  schema: z.ZodSchema<any>;
  onSubmit: (data: any) => Promise<void>;
  children: (methods: UseFormReturn<any>) => ReactNode;
  submitText: string;
  isLoading?: boolean;
  error?: string | null;
  onErrorDismiss?: () => void;
}

export const AuthForm = ({
  schema,
  onSubmit,
  children,
  submitText,
  isLoading = false,
  error,
  onErrorDismiss,
}: AuthFormProps) => {
  const methods = useForm({
    resolver: zodResolver(schema),
  });

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {" "}
      {/* Increased spacing */}
      {error && (
        <ErrorAlert
          error={error}
          onDismiss={onErrorDismiss || (() => {})}
          autoDismiss={true}
          dismissTime={3000}
        />
      )}
      {children(methods)}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Loading...
          </div>
        ) : (
          submitText
        )}
      </Button>
    </form>
  );
};
