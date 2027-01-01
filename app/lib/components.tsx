import React from 'react';

// ─── Section wrapper ──────────────────────────────────────────────────────────

export function Block({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div
      className="look-at-me opacity-0"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────

export function Divider() {
  return <div className="border-t border-bone/10 my-10" />;
}

// ─── Media slot ───────────────────────────────────────────────────────────────
// Placeholder for an image / graph / video. Pass `src` once you have the file
// (put it in /public, e.g. src="/images/billy/hero.png") and it renders the image.

export function MediaSlot({
  label,
  caption,
  src,
  aspect = 'aspect-video',
}: {
  label: string;
  caption?: string;
  src?: string;
  aspect?: string;
}) {
  return (
    <figure className="w-full">
      <div
        className={`${aspect} w-full overflow-hidden flex items-center justify-center ${
          src ? 'border border-bone/10' : 'border border-dashed border-bone/20 bg-bone/[0.02]'
        }`}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={caption ?? label} className="w-full h-full object-cover" />
        ) : (
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-sage/40 text-center px-4">
            [ {label} ]
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="font-mono text-xs text-sage/50 mt-3">{caption}</figcaption>
      )}
    </figure>
  );
}
