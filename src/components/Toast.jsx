import { Check, Info, X } from 'lucide-react';

/**
 * Accessible floating toast banner for copy-email confirmation and interactive notices.
 */
export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isSuccess = toast.variant === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast-enter fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium sm:right-6 sm:bottom-6"
      style={{
        backgroundColor: 'var(--bg-surface-elevated)',
        borderColor: isSuccess ? 'var(--accent-verify)' : 'var(--border-strong)',
        color: 'var(--ink-primary)',
        boxShadow: 'var(--shadow-toast)',
      }}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: isSuccess ? 'var(--accent-verify-soft)' : 'var(--accent-primary-soft)',
          color: isSuccess ? 'var(--accent-verify)' : 'var(--accent-primary)',
        }}
        aria-hidden="true"
      >
        {isSuccess ? <Check className="h-4 w-4" /> : <Info className="h-4 w-4" />}
      </span>

      <span className="leading-snug">{toast.message}</span>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-auto rounded-md p-1 transition-colors cursor-pointer hover:opacity-75"
        style={{ color: 'var(--ink-muted)' }}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
