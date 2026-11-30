"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ConnectionMessagesError } from "@/types/GlobalTypes";



export function ConnectionToast({ connected, error }: { connected?: string | undefined; error?: string | undefined }) {
  const router = useRouter();

  useEffect(() => {
    if (connected === "facebook") {
      toast.success("Facebook Page connected.", { id: "fb-connect" });
    } else if (error) {
      toast.error(ConnectionMessagesError[error] ?? "Something went wrong.", { id: "fb-connect" });
    }
    if (connected || error) router.replace("/dashboard/publishing");
  }, [connected, error, router]);

  return null;
}