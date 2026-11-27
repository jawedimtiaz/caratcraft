import * as React from "react";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "warning" | "info";
}

export interface ToastProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastViewport: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  const variantStyles = {
    success: {
      card: "border-emerald-200 bg-emerald-50 text-emerald-950",
      icon: "text-emerald-700",
      symbol: "✓",
      live: "polite" as const,
    },
    error: {
      card: "border-rose-200 bg-rose-50 text-rose-950",
      icon: "text-rose-700",
      symbol: "✕",
      live: "assertive" as const,
    },
    warning: {
      card: "border-amber-200 bg-amber-50 text-amber-950",
      icon: "text-amber-700",
      symbol: "!",
      live: "polite" as const,
    },
    info: {
      card: "border-slate-200 bg-white text-slate-900 shadow-lg",
      icon: "text-[#064e3b]",
      symbol: "ℹ",
      live: "polite" as const,
    },
  };

  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const style = variantStyles[toast.variant || "info"];
        return (
          <div
            key={toast.id}
            role={toast.variant === "error" ? "alert" : "status"}
            aria-live={style.live}
            className={`pointer-events-auto p-4 rounded-xl border shadow-md flex items-start gap-3 transition-all ${style.card}`}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-1 ring-inset ${
                toast.variant === "success"
                  ? "bg-emerald-100 text-emerald-800 ring-emerald-600/30"
                  : toast.variant === "error"
                  ? "bg-rose-100 text-rose-800 ring-rose-600/30"
                  : toast.variant === "warning"
                  ? "bg-amber-100 text-amber-800 ring-amber-600/30"
                  : "bg-emerald-50 text-emerald-800 ring-emerald-600/30"
              }`}
              aria-hidden="true"
            >
              {style.symbol}
            </span>
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-sm leading-tight text-neutral-900">
                {toast.title}
              </h4>
              {toast.description && (
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="cursor-pointer -mr-1 -mt-1 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
};
