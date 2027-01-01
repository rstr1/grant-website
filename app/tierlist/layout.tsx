import { pageMetadata } from '@/app/lib/seo';

export const metadata = pageMetadata('/tierlist', 'Music Tierlist', 'Albums Grant Dong has rated and reviewed. Dive through them in 3D, or read them as a list.');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
