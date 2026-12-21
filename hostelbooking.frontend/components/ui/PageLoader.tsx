import { KeyRound } from "lucide-react";

interface PageLoaderProps {
  message?: string;
}

/** Full-screen branded loader. Used by loading.tsx and by NavigationOverlay. */
export function PageLoader({ message = "Getting things ready…" }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-white px-5"
    >
      {/* Soft glow behind the logo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300/40 blur-3xl md:size-96" />
      </div>

      {/* Logo with pulsing rings */}
      <div className="relative grid size-20 place-items-center">
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-3xl bg-brand-400/30 [animation-duration:2s]"
        />
        <span
          aria-hidden
          className="absolute inset-2 animate-ping rounded-2xl bg-brand-400/30 [animation-delay:0.5s] [animation-duration:2s]"
        />
        <span className="relative grid size-16 animate-float place-items-center rounded-2xl bg-primary text-white shadow-lift">
          <KeyRound className="size-8" aria-hidden />
        </span>
      </div>

      <p className="mt-8 font-display text-lg font-semibold">{message}</p>

      {/* Indeterminate progress bar */}
      <div aria-hidden className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-brand-100">
        <div className="h-full w-2/5 animate-indeterminate rounded-full bg-primary motion-reduce:animate-none" />
      </div>
    </div>
  );
}