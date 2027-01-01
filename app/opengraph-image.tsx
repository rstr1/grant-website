import { ogImage, ogSize } from '@/app/lib/og-image';

export const alt = 'Grant Dong: Software Engineer';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
    return ogImage('Software Engineer', 'Projects, photography and music');
}
