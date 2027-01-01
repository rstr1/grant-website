import { albumData, archiveCover, savedCover } from '../data/albums';

// -1 means not rated yet, so those are left out, as in the dive.
const RATED = albumData
  .filter((a) => a.rating !== -1)
  .sort((a, b) => b.rating - a.rating);

/** Plain HTML version of the dive: works with keyboards, screen readers and no WebGL. */
export default function AlbumList() {
  return (
    <ol className="mt-12 max-w-4xl">
      {RATED.map((album) => (
        <li key={album.key} className="flex gap-5 border-t border-bone/10 py-6 sm:gap-8">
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
              <details className="mt-3">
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
