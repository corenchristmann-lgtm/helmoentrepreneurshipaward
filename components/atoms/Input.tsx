"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { AlertCircle, Check } from "lucide-react";

const inputVariants = cva(
  // Base styles - WCAG 2.2 compliant
  [
    "flex w-full",
    "min-h-11 px-4 py-2.5",
    "text-base md:text-sm",
    "bg-background text-foreground",
    "border border-input rounded-lg",
    "placeholder:text-muted-foreground",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
  ],
  {
    variants: {
      variant: {
        default: "",
        error: [
          "border-destructive",
          "focus-visible:ring-destructive",
          "text-destructive",
        ],
        success: [
          "border-[var(--success)]",
          "focus-visible:ring-[var(--success)]",
        ],
      },
      inputSize: {
        sm: "min-h-9 px-3 py-2 text-sm",
        md: "min-h-11 px-4 py-2.5",
        lg: "min-h-12 px-5 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  successMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isRequired?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      variant,
      inputSize,
      label,
      helperText,
      errorMessage,
      successMessage,
      leftIcon,
      rightIcon,
      isRequired,
      id,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;
    const successId = `${inputId}-success`;

    // Determine variant based on messages
    const computedVariant = errorMessage
      ? "error"
      : successMessage
        ? "success"
        : variant;

    // Build aria-describedby
    const describedByIds = [
      ariaDescribedBy,
      helperText && helperId,
      errorMessage && errorId,
      successMessage && successId,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-foreground"
          >
            {label}
            {isRequired && (
              <span className="ml-1 text-destructive" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            className={cn(
              inputVariants({ variant: computedVariant, inputSize }),
              leftIcon && "pl-10",
              (rightIcon || errorMessage || successMessage) && "pr-10",
              className
            )}
            aria-invalid={!!errorMessage}
            aria-required={isRequired}
            aria-describedby={describedByIds || undefined}
            {...props}
          />

          {(rightIcon || errorMessage || successMessage) && (
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              {errorMessage ? (
                <AlertCircle
                  className="h-5 w-5 text-destructive"
                  aria-hidden="true"
                />
              ) : successMessage ? (
                <Check
                  className="h-5 w-5 text-[var(--success)]"
                  aria-hidden="true"
                />
              ) : (
                <span className="text-muted-foreground">{rightIcon}</span>
              )}
            </div>
          )}
        </div>

        {/* Helper/Error/Success Messages */}
        {helperText && !errorMessage && !successMessage && (
          <p id={helperId} className="text-sm text-muted-foreground">
            {helperText}
          </p>
        )}

        {errorMessage && (
          <p
            id={errorId}
            className="flex items-center gap-1.5 text-sm text-destructive"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {errorMessage}
          </p>
        )}

        {successMessage && !errorMessage && (
          <p
            id={successId}
            className="flex items-center gap-1.5 text-sm text-[var(--success)]"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            {successMessage}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
