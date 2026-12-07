import { useEffect } from 'react';

interface CompletionToastProps {
  title: string;
  body: string;
  onDismiss: () => void;
}

export function CompletionToast({ title, body, onDismiss }: CompletionToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 9000);
    return () => window.clearTimeout(timer);
  }, [title, body, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-sm z-40 p-3.5 rounded-xl bg-[#112240] border border-[#233554] shadow-2xl flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        <img
          src="/favicon.svg"
          alt=""
          className="w-8 h-8 shrink-0 rounded-lg"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#F8FAFC] truncate">{title}</div>
          <div className="text-xs text-[#CBD5E1] mt-0.5">{body}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1D3557] hover:bg-[#274775] text-[#F8FAFC] border border-[#334155] transition-colors shrink-0 cursor-pointer"
      >
        Entendido
      </button>
    </div>
  );
}
