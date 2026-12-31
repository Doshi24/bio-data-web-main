import { Check, Copy, X } from 'lucide-react';
import { useInstantFeedback } from '../useOptimistic';

function CopyButton({ value, label }) {
  const [state, run] = useInstantFeedback();
  const Icon = state === 'done' ? Check : state === 'failed' ? X : Copy;
  const status = state === 'done' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy';

  return (
    <button
      type="button"
      onClick={() => run(() => navigator.clipboard.writeText(value))}
      aria-label={`${status} ${label}`}
      className="ml-auto flex min-h-11 w-11 shrink-0 sm:w-28 items-center justify-center gap-1 rounded-md border border-wine text-sm font-semibold text-wine active:scale-95"
    >
      <Icon className="h-4 w-4" />
      <span aria-live="polite" className="sr-only sm:not-sr-only">{status}</span>
    </button>
  );
}

export default CopyButton;
