"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-0)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--accent)] px-5 py-3 text-slate-950 shadow-[0_12px_30px_rgba(74,222,128,0.22)] hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]",
        secondary:
          "border border-white/14 bg-white/6 px-5 py-3 text-white hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10",
        ghost:
          "px-4 py-2 text-[var(--text-secondary)] hover:bg-white/6 hover:text-white"
      },
      size: {
        default: "",
        sm: "px-4 py-2 text-xs",
        lg: "px-6 py-3.5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
}

export function Button({
  className,
  variant,
  size,
  href,
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={cn(buttonVariants({ variant, size }), className)}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
