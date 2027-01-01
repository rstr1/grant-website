'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PHOTOS, type Photo } from '../data/photos';

export default function Gallery() {
    const [open, setOpen] = useState<Photo | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (open) dialogRef.current?.showModal();
    }, [open]);

    return (
        <>
            <ul className="mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
                {PHOTOS.map((photo, i) => (
                    <li key={photo.src.src} className={i === 0 ? 'sm:col-span-2' : undefined}>
                        <button
                            type="button"
                            onClick={() => setOpen(photo)}
                            aria-label={`Enlarge photo: ${photo.alt}`}
                            className="group block w-full overflow-hidden rounded-lg border border-bone/10 transition-colors duration-300 hover:border-light_green/40"
                        >
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                placeholder="blur"
                                preload={i === 0}
                                sizes={i === 0 ? '(min-width: 1280px) 1024px, 80vw' : '(min-width: 1280px) 512px, (min-width: 649px) 40vw, 80vw'}
                                className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                            />
                        </button>
                    </li>
                ))}
            </ul>

            {/* Native dialog: handles Escape and focus. Clicking anywhere closes it. */}
            <dialog
                ref={dialogRef}
                aria-label="Enlarged photo"
                onClose={() => setOpen(null)}
                onClick={() => dialogRef.current?.close()}
                className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-forest_deep/90"
            >
                {open && (
                    <>
                        <Image
                            src={open.src}
                            alt={open.alt}
                            placeholder="blur"
                            sizes="95vw"
                            className="h-auto max-h-[90vh] w-auto max-w-[95vw] rounded-lg"
                        />
                        <button
                            type="button"
                            aria-label="Close photo"
                            className="absolute right-3 top-3 h-10 w-10 rounded-full bg-forest_deep/80 text-2xl leading-none text-bone transition-colors hover:text-light_green"
                        >
                            &times;
                        </button>
                    </>
                )}
            </dialog>
        </>
    );
}
