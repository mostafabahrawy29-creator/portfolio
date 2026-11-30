import { Check, Info, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  const ok = toast.variant === 'success';
  return (
    <div
      role="status"
      aria-live="polite"
      className="card toast-in fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 px-4 py-3 text-sm font-semibold sm:right-6 sm:bottom-6"
      style={{ boxShadow: 'var(--shadow-pop)' }}
    >
      <span className={`icon-tile ${ok ? 'tone-teal' : 'tone-primary'} !h-8 !w-8 !rounded-lg`}>
        {ok ? <Check className="h-4 w-4" /> : <Info className="h-4 w-4" />}
      </span>
      <span>{toast.message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss" className="ml-auto cursor-pointer rounded-md p-1" style={{ color: 'var(--text-3)' }}>
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
