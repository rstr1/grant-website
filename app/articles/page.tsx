import type { Metadata } from 'next';

// Remove once there's a post, and add it to data/nav.ts and sitemap.ts.
export const metadata: Metadata = { title: 'Articles', robots: { index: false } };

export default function Articles() {
    return (
        
        <div className="p-10 pt-24">

            hello
        </div>
    );
}