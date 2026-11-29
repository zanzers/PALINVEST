import { Wordmark } from "./Wordmark";

export function LoadingScreen() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-(--midnight) animate-in fade-in duration-200"
    >
      <div className="animate-pulse">
        <Wordmark />
      </div>

      <div className="h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-[loading-bar_1.1s_ease-in-out_infinite] rounded-full bg-(--sunset)" />
      </div>

      <span className="sr-only">Loading</span>
    </div>
  );
}