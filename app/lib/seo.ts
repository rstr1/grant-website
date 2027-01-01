import type { Metadata } from 'next';

export const SITE_URL = 'https://www.grant-dong.com';
export const SITE_NAME = 'Grant Dong';

/** Title, description, canonical URL and share text for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
    return {
        // Absolute, because a layout's plain title would drop the suffix on pages below it.
        title: { absolute: `${title} | ${SITE_NAME}` },
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website' },
        twitter: { card: 'summary_large_image', title, description },
    };
}
