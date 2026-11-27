import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "info";
  withDot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  withDot = false,
  className = "",
  children,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide select-none ring-1 ring-inset";

  const variantStyles = {
    default: "bg-[#fffbeb] text-[#92400e] ring-amber-600/25",
    success: "bg-emerald-50 text-emerald-900 ring-emerald-600/25",
    warning: "bg-amber-100 text-amber-950 ring-amber-700/35",
    error: "bg-rose-50 text-rose-900 ring-rose-600/25",
    info: "bg-slate-100 text-slate-800 ring-slate-500/25",
  };

  const dotStyles = {
    default: "bg-[#b45309]",
    success: "bg-emerald-600",
    warning: "bg-amber-600",
    error: "bg-rose-600",
    info: "bg-slate-600",
  };

  return (
    <span
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {withDot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dotStyles[variant]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
