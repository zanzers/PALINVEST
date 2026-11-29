"use client";

import Link from "next/link";
import { useState, type ComponentProps, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { LoadingScreen } from "@/components/brand/LoadingScreen";

export function LoadingLink({ onClick, children, ...props }: ComponentProps<typeof Link>) {
  const [loading, setLoading] = useState(false);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    // let ctrl/cmd/shift/middle-click open a new tab without showing the loader
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    setLoading(true);
  }

  return (
    <>
      <Link {...props} onClick={handleClick}>
        {children}
      </Link>
      {loading && createPortal(<LoadingScreen />, document.body)}
    </>
  );
}