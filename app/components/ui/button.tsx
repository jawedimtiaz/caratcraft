import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  loadingText?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      disabled,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all select-none cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2";

    const variantStyles = {
      primary:
        "bg-[#064e3b] text-white hover:bg-[#043628] active:bg-[#03281e] focus-visible:ring-[#b45309] shadow-xs",
      secondary:
        "bg-[#fef3c7] text-[#064e3b] hover:bg-[#fde68a] active:bg-[#fcd34d] border border-[#fde68a] focus-visible:ring-[#b45309] font-semibold",
      outline:
        "border border-[#064e3b] text-[#064e3b] bg-white hover:bg-emerald-50/60 active:bg-emerald-100/60 focus-visible:ring-[#b45309]",
      ghost:
        "text-[#0f172a] bg-transparent hover:bg-neutral-100 active:bg-neutral-200 focus-visible:ring-[#b45309]",
      destructive:
        "bg-rose-700 text-white hover:bg-rose-800 active:bg-rose-900 focus-visible:ring-rose-500 shadow-xs",
    };

    const sizeStyles = {
      sm: "text-xs px-3 py-2 min-h-[44px] min-w-[44px] gap-1.5", // 44px min touch target
      md: "text-sm px-4 py-2.5 min-h-[44px] min-w-[44px] gap-2", // 44px min touch target
      lg: "text-base px-6 py-3 min-h-[48px] min-w-[48px] gap-2.5 font-semibold",
    };

    const disabledStyles =
      disabled || isLoading
        ? "opacity-50 cursor-not-allowed pointer-events-none"
        : "";

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        <span>{isLoading && loadingText ? loadingText : children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
