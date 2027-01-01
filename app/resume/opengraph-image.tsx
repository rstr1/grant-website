import { ogImage, ogSize } from '@/app/lib/og-image';

export const alt = 'Grant Dong: Resume';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
    return ogImage('Resume', 'Computer Science & Finance graduate, University of Sydney');
}
