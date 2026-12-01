/**
 * CaratCraft Toast Notification System for Wishlist Toggles & Actions
 */

import * as React from "react";
import { Link } from "react-router";

export interface ToastMessage {
  id: string;
  title: string;
  productTitle: string;
  actionLabel?: string;
  actionHref?: string;
  type: "added" | "removed" | "info";
}

interface ToastContextValue {
  showToast: (toast: Omit<ToastMessage, "id">) => void;
}

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  const showToast = React.useCallback((toast: Omit<ToastMessage, "id">) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Fixed Toast Container */}
      <aside
        aria-label="Notifications"
        aria-live="polite"
        className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            data-testid="toast-notification"
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white/95 backdrop-blur-md p-4 shadow-xl text-neutral-900 transition-all animate-in fade-in slide-in-from-bottom-3 duration-300"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  toast.type === "added"
                    ? "bg-rose-50 text-rose-600 border border-rose-200"
                    : toast.type === "removed"
                      ? "bg-neutral-100 text-neutral-600 border border-neutral-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {toast.type === "added" ? (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold text-neutral-900 truncate">{toast.title}</p>
                <p className="text-[11px] text-neutral-600 truncate">{toast.productTitle}</p>
              </div>
            </div>

            {toast.actionLabel && toast.actionHref && (
              <Link
                to={toast.actionHref}
                onClick={() => removeToast(toast.id)}
                className="shrink-0 text-xs font-semibold text-[#064E3B] hover:underline whitespace-nowrap"
              >
                {toast.actionLabel}
              </Link>
            )}
          </div>
        ))}
      </aside>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
