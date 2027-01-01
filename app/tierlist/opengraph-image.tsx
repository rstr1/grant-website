import { ogImage, ogSize } from '@/app/lib/og-image';

export const alt = 'Grant Dong: Music Tierlist';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
    return ogImage('Music Tierlist', 'Albums, rated and reviewed');
}
