import { pageMetadata } from '@/app/lib/seo';
import Gallery from './gallery';

export const metadata = pageMetadata('/photography', 'Photography', 'Photos by Grant Dong');

export default function Photography() {
    return (
        <div className="min-h-screen px-[10%] pb-40 pt-40">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-sage/85">Photography</p>
            <div className="mt-8 h-px w-full max-w-5xl bg-bone/10" />
            <p className="mt-8 max-w-[68ch] font-geist text-lg leading-relaxed text-sage">
                good memories
            </p>

            <Gallery />
        </div>
    );
}
