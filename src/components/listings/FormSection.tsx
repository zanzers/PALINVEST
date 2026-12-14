import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { fieldClass } from "@/types/GlobalTypes";

export const inputClass = (error?: string) => cn(fieldClass, "h-10 text-foreground", error && "border-red-500");
export const textareaClass = (error?: string) =>
  cn(fieldClass, "min-h-32 py-2.5 text-foreground", error && "border-red-500");

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="text-sm font-semibold">{title}</h2>
      {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
      {label}
      {children}
      {error ? (
        <span className="block text-xs font-normal text-red-600">{error}</span>
      ) : hint ? (
        <span className="block text-[11px] font-normal">{hint}</span>
      ) : null}
    </label>
  );
}