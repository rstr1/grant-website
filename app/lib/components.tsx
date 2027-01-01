import React from 'react';
import { dithered_background, gradient_background } from './constants';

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

// ─── Body paragraph ───────────────────────────────────────────────────────────

export function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-geist text-sage/90 leading-relaxed mb-6 max-w-[68ch]"
      style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}
    >
      {children}
    </p>
  );
}

// ─── Fade to footer ───────────────────────────────────────────────────────────
// Pass the height as a class, e.g. "h-[40vh]".

export function FadeToFooter({ className }: { className: string }) {
  return (
    <div
      className={className}
      style={{ background: `linear-gradient(to bottom, ${dithered_background}, ${gradient_background})` }}
    />
  );
}

// ─── Media slot ───────────────────────────────────────────────────────────────
// A framed image with an optional caption. Files live in /public,
// e.g. src="/images/billy/hero.png".

export function MediaSlot({
  label,
  caption,
  src,
  aspect = 'aspect-video',
}: {
  label: string;
  caption?: string;
  src: string;
  aspect?: string;
}) {
  return (
    <figure className="w-full">
      <div className={`${aspect} w-full overflow-hidden border border-bone/10`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={label} className="w-full h-full object-cover" />
      </div>
      {caption && (
        <figcaption className="font-mono text-xs text-sage/85 mt-3">{caption}</figcaption>
      )}
    </figure>
  );
}
