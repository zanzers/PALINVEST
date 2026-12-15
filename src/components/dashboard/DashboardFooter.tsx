import { currentYear } from "@/lib/date/date";

export function DashboardFooter() {
  return (
    <footer className="mt-12 border-t pt-6">
      <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <p>© {currentYear()} PALINVEST. All rights reserved.</p>
      </div>
    </footer>
  );
}