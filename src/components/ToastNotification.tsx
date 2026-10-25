import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastNotificationProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div 
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => (
        <ToastSingle key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastSingle: React.FC<{ toast: ToastItem; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div
      role="status"
      className={`pointer-events-auto p-3.5 rounded-2xl border shadow-xl flex items-start gap-3 transition-all animate-slide-up ${
        toast.type === 'success'
          ? 'bg-[#1C251D] border-emerald-500/30 text-emerald-200'
          : toast.type === 'error'
          ? 'bg-[#291717] border-red-500/30 text-red-200'
          : 'bg-[#20201D] border-[rgba(244,240,232,0.18)] text-[#F4F0E8]'
      }`}
    >
      <div className="shrink-0 mt-0.5">
        {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
        {toast.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-400" />}
        {toast.type === 'info' && <Info className="w-4 h-4 text-[#C47748]" />}
      </div>

      <div className="flex-1 text-xs leading-relaxed font-sans pr-1">
        {toast.message}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 p-1 rounded-md text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-black/20 transition-colors cursor-pointer"
        aria-label="Dismiss message"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
