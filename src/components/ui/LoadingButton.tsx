"use client";

import type { ComponentProps, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = Omit<ComponentProps<typeof Button>, "children"> & {
  loading?: boolean;
  children: ReactNode;
};

const SIZE = 48; 

export function LoadingButton({ loading = false, children, className, disabled, ...props }: Props) {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={false}
        animate={{ width: loading ? SIZE : "100%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Button
          disabled={disabled || loading}
          aria-busy={loading}
          className={cn(
            "h-12 w-full overflow-hidden text-base transition-[border-radius,background-color] duration-300",
            loading && "rounded-full px-0 disabled:opacity-100 [&_svg]:size-5",
            className,
          )}
          {...props}
        >
          <AnimatePresence mode="wait" initial={false}>
            {loading ? (
              <motion.span
                key="spinner"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.15 }}
                className="grid place-items-center"
              >
                <Loader2 className="animate-spin" />
                <span className="sr-only">Loading</span>
              </motion.span>
            ) : (
              <motion.span
                key="label"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {children}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>
    </div>
  );
}