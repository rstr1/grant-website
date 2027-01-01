import { pageMetadata } from '@/app/lib/seo';

export const metadata = pageMetadata('/projects', 'Projects', 'Software and game projects by Grant Dong, from a co-op horror game to a Raspberry Pi camera driver.');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
