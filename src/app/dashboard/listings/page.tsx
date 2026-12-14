import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth/session";
import { ListingForm } from "@/components/listings/ListingForm";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Create listing</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add the property details, then pin its location on the map.
        </p>
      </header>

      <ListingForm />
    </div>
  );
}