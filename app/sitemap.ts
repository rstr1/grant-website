import type { MetadataRoute } from 'next';
import { PROJECTS } from './data/projects';
import { SITE_URL } from './lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        '',
        '/projects',
        ...PROJECTS.map(({ slug }) => `/projects/${slug}`),
        '/photography',
        '/tierlist',
        '/resume',
    ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
