import { ogImage, ogSize } from '@/app/lib/og-image';

export const alt = 'Grant Dong: Projects';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
    return ogImage('Projects', 'Software and games');
}
