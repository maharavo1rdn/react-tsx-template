import { type InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import type { FieldState } from "@/types";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement>,
  FieldState { }


export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      className,
      rightElement,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const hasDescription = Boolean(error ?? helperText);

    return (
      <div className="flex w-full flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-[0.95rem] font-semibold text-slate-700"
        >
          {label}
        </label>

        <div className="relative">
          <input
            id={inputId}
            ref={ref}
            className={cn(
              "h-11 w-full rounded-lg border bg-surface px-3 pr-11 text-base text-slate-900 outline-none transition-all",
              "placeholder:text-slate-400",
              "focus:border-primary focus:ring-2 focus:ring-primary/15",
              "disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400",
              error
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15"
                : "border-slate-200",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={hasDescription ? descriptionId : undefined}
            {...props}
          />

          {rightElement && (
            <div className="absolute inset-y-0 right-3 flex items-center">
              {rightElement}
            </div>
          )}
        </div>

        {hasDescription && (
          <span
            id={descriptionId}
            className={cn(
              "text-sm",
              error ? "text-rose-600" : "text-slate-500"
            )}
          >
            {error ?? helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
