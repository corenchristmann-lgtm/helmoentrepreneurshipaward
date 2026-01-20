"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  // Base styles - WCAG 2.2 compliant (min 44px touch target)
  [
    "inline-flex items-center justify-center gap-2",
    "min-h-11 px-6 py-2.5",
    "text-sm font-medium",
    "rounded-lg",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "select-none",
    "whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-primary text-primary-foreground",
          "hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25",
          "active:scale-[0.98]",
        ],
        secondary: [
          "bg-secondary text-secondary-foreground",
          "border border-border",
          "hover:bg-secondary/80 hover:border-border/80",
          "active:scale-[0.98]",
        ],
        outline: [
          "border-2 border-primary bg-transparent text-primary",
          "hover:bg-primary hover:text-primary-foreground",
          "active:scale-[0.98]",
        ],
        ghost: [
          "bg-transparent text-foreground",
          "hover:bg-muted",
          "active:bg-muted/80",
        ],
        destructive: [
          "bg-destructive text-white",
          "hover:bg-destructive/90",
          "active:scale-[0.98]",
        ],
        link: [
          "bg-transparent text-primary underline-offset-4",
          "hover:underline",
          "min-h-0 px-0 py-0",
        ],
        award: [
          "bg-gradient-to-r from-helmo-orange to-helmo-pink text-white",
          "hover:shadow-lg hover:shadow-helmo-orange/30",
          "hover:scale-[1.02]",
          "active:scale-[0.98]",
        ],
      },
      size: {
        sm: "min-h-9 px-4 py-2 text-xs rounded-md",
        md: "min-h-11 px-6 py-2.5 text-sm",
        lg: "min-h-12 px-8 py-3 text-base",
        xl: "min-h-14 px-10 py-4 text-lg font-semibold",
        icon: "min-h-11 w-11 p-0",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      asChild = false,
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    // For asChild, we don't want to render icons/loading inside Slot
    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size, fullWidth, className }))}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        aria-disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{loadingText || "Chargement..."}</span>
          </>
        ) : (
          <>
            {leftIcon && (
              <span className="shrink-0" aria-hidden="true">
                {leftIcon}
              </span>
            )}
            {children}
            {rightIcon && (
              <span className="shrink-0" aria-hidden="true">
                {rightIcon}
              </span>
            )}
          </>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
