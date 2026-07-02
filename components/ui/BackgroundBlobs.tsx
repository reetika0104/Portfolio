/**
 * Fixed, decorative pastel blurred blobs that sit behind all content.
 * Purely aesthetic, hidden from assistive tech.
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-lavender-300/40 blur-3xl animate-blob dark:bg-lavender-600/20" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-blush/50 blur-3xl animate-blob dark:bg-rose/10 [animation-delay:4s]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-rose-light/30 blur-3xl animate-blob dark:bg-lavender-500/10 [animation-delay:8s]" />
    </div>
  );
}
