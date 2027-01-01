import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-[10%] text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-sage">404</p>
            <h1 className="mt-6 font-playfair text-5xl font-bold text-bone sm:text-7xl">Nothing here</h1>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-sage">
                This page doesn&apos;t exist, or it&apos;s been moved.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-8 font-mono text-lg text-bone">
                <Link href="/" className="transition-colors duration-300 hover:text-light_green">Home →</Link>
                <Link href="/projects" className="transition-colors duration-300 hover:text-light_green">Projects →</Link>
            </div>
        </div>
    );
}
