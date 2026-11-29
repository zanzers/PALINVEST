import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getCurrentUser } from "@/services/auth/session";
import { ROUTES } from "@/types/config/dashboard-nav";


export default async function DashboardHomePage() {
  const user = await getCurrentUser();
  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome back, {firstName}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your listings.
        </p>
      </div>

      <Link
        href={ROUTES.createListing}
        className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
      >
        <PlusCircle className="h-4 w-4" />
        Create Listing
      </Link>
    </div>
  );
}