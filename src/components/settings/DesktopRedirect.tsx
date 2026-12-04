"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function DesktopRedirect({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const go = () => {
      if (query.matches) router.replace(href);
    };

    go();
    query.addEventListener("change", go);
    return () => query.removeEventListener("change", go);
  }, [href, router]);

  return null;
}