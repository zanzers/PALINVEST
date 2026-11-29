"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const inputSizes = {
  sm: "h-11",
  md: "h-12",
  lg: "h-14",
  xl: "h-16",
} as const;

// floated label size + resting (inside the box) label size
const labelSizes = {
  sm: "text-xs peer-placeholder-shown:text-sm",
  md: "text-sm peer-placeholder-shown:text-base",
  lg: "text-base peer-placeholder-shown:text-lg",
} as const;

type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  label?: string;
  inputSize?: keyof typeof inputSizes;
  labelSize?: keyof typeof labelSizes;
  /** Must match the surface behind the input (default: page background) */
  labelClassName?: string;
};

function Input({
  className,
  type = "text",
  label,
  id,
  inputSize = "md",
  labelSize = "md",
  labelClassName,
  ...props
}: InputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  if (!label) {
    return (
      <input
        id={inputId}
        type={type}
        data-slot="input"
        className={cn(
          "flex w-full min-w-0 rounded-sm border border-input bg-transparent px-4 py-2 text-base shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-(--electric) focus-visible:ring-1 focus-visible:ring-(--electric) disabled:pointer-events-none disabled:opacity-50 md:text-sm",
          inputSizes[inputSize],
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <div className="relative w-full">
      <input
        id={inputId}
        type={type}
        data-slot="input"
        {...props}
        placeholder=" "
        className={cn(
          "peer flex w-full min-w-0 rounded-md border border-input bg-transparent px-4 py-2 text-base outline-none transition-all",
          "focus:border-(--electric) focus:ring-1 focus:ring-(--electric)",
          "disabled:pointer-events-none disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
          inputSizes[inputSize],
          className,
        )}
      />

      <label
        htmlFor={inputId}
        className={cn(
          "pointer-events-none absolute left-4 top-0 z-10 -translate-y-1/2 bg-background px-1 text-muted-foreground transition-all",
          "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-muted-foreground",
          "peer-focus:top-0 peer-focus:text-(--electric)",
          "peer-aria-invalid:text-destructive peer-aria-invalid:peer-focus:text-destructive",
          labelSizes[labelSize],
          labelClassName,
        )}
      >
        {label}
      </label>
    </div>
  );
}

export { Input };



