import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      helperText,
      errorMessage,
      required,
      disabled,
      className = "",
      ...props
    },
    ref
  ) => {
    // Generate fallback unique ID for accessible pairing
    const autoId = React.useId();
    const inputId = id || `input-${autoId}`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const hasError = Boolean(errorMessage);

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold uppercase tracking-wider text-[#0f172a]"
          >
            {label}
            {required && (
              <span className="text-rose-600 ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={hasError ? "true" : undefined}
          aria-describedby={
            hasError ? errorId : helperText ? helperId : undefined
          }
          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0f172a] bg-white transition-colors placeholder:text-neutral-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1 ${
            hasError
              ? "border-rose-600 focus-visible:ring-rose-500 focus-visible:border-rose-600"
              : "border-neutral-300 hover:border-neutral-400 focus-visible:border-[#064e3b] focus-visible:ring-[#064e3b]"
          } ${
            disabled
              ? "bg-neutral-100 text-neutral-500 cursor-not-allowed border-neutral-200"
              : ""
          } ${className}`}
          {...props}
        />

        {hasError ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-rose-700 flex items-center gap-1"
          >
            <span aria-hidden="true">⚠️</span>
            <span>{errorMessage}</span>
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-neutral-500">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
