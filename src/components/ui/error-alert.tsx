import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface ErrorAlertProps {
  error: string | null;
  onDismiss: () => void;
  autoDismiss?: boolean;
  dismissTime?: number;
  className?: string;
}

export const ErrorAlert = ({
  error,
  onDismiss,
  autoDismiss = true,
  dismissTime = 3000,
  className,
}: ErrorAlertProps) => {
  useEffect(() => {
    if (error && autoDismiss) {
      const timer = setTimeout(() => {
        onDismiss();
      }, dismissTime);

      return () => clearTimeout(timer);
    }
  }, [error, autoDismiss, dismissTime, onDismiss]);

  if (!error) return null;

  return (
    <div
      className={cn(
        'relative p-4 mb-4 border border-destructive/50 text-destructive bg-destructive/10 rounded-lg transition-all duration-300',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{error}</p>
        </div>
        <button
          onClick={onDismiss}
          className="ml-3 flex-shrink-0 text-destructive hover:text-destructive/80 transition-colors"
          aria-label="Dismiss error"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};