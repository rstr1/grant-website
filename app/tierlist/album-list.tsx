import { useEffect, useRef } from 'react';
import { albumsByRating, archiveCover, savedCover } from '../data/albums';

/** Plain HTML version of the dive: works with keyboards, screen readers and no WebGL. */
export default function AlbumList({ openKey }: { openKey: string | null }) {
  const openRef = useRef<HTMLLIElement>(null);

  // Arrived from a link to one album: go to it, and move keyboard focus there too.
  useEffect(() => {
    openRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
    openRef.current?.focus({ preventScroll: true });
  }, [openKey]);

  return (
    <ol className="mt-12 max-w-4xl">
      {albumsByRating.map((album) => (
        <li
          key={album.key}
          ref={album.key === openKey ? openRef : undefined}
          tabIndex={album.key === openKey ? -1 : undefined}
          className="flex scroll-mt-24 gap-5 border-t border-bone/10 py-6 outline-none sm:gap-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- already small */}
          <img
            src={savedCover(album.mbid)}
            onError={(e) => {
              // Not saved yet: use the archive, once.
              const img = e.currentTarget;
              if (!img.dataset.retried) {
                img.dataset.retried = 'true';
                img.src = archiveCover(album.mbid, 250);
              }
            }}
            alt=""
            width={112}
            height={112}
            loading="lazy"
            className="h-20 w-20 shrink-0 bg-forest_deep object-cover sm:h-28 sm:w-28"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-playfair text-2xl font-bold text-bone">{album.title}</h2>
              <p className="shrink-0 font-mono text-xl text-bone">
                {album.rating.toFixed(1)}
                <span className="sr-only"> out of 10</span>
              </p>
            </div>
            <p className="mt-1 text-sage">{album.artist} · {album.year}</p>
            {album.review && (
              <details className="mt-3" open={album.key === openKey}>
                <summary className="w-fit cursor-pointer font-mono text-sm text-bone transition-colors hover:text-light_green">
                  Read review<span className="sr-only"> of {album.title}</span>
                </summary>
                {album.review.split('\n').filter(Boolean).map((para, i) => (
                  <p key={i} className="mt-3 max-w-[68ch] leading-relaxed text-sage">{para}</p>
                ))}
              </details>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
