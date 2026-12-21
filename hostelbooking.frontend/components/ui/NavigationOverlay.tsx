import { PageLoader } from "./PageLoader";

/** Covers the current page while a programmatic navigation is in progress. */
export function NavigationOverlay({ message }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 animate-fade-in bg-white">
      <PageLoader message={message} />
    </div>
  );
}