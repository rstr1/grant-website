import type { StaticImageData } from 'next/image';
import lakesideVillage from '@/public/photography/web/lakeside-village.webp';
import terracottaLane from '@/public/photography/web/terracotta-lane.webp';
import footballPitch from '@/public/photography/web/football-pitch.webp';
import balconyBlossoms from '@/public/photography/web/balcony-blossoms.webp';
import hilltopPair from '@/public/photography/web/hilltop-pair.webp';

export interface Photo {
    src: StaticImageData;
    alt: string;
}

// To add a photo: export a ~2400px wide .webp into /public/photography/web,
// import it above, and add it here. The first photo is shown full width.
export const PHOTOS: Photo[] = [
    { src: lakesideVillage, alt: 'Lakeside village with a jetty, a red kayak and a wooden boat, mountains and cloud behind' },
    { src: terracottaLane, alt: 'Narrow lane between terracotta and cream buildings, looking down to a lake' },
    { src: balconyBlossoms, alt: 'Person standing on the balcony of a blue building above pink blossom trees' },
    { src: footballPitch, alt: 'Empty football pitch seen through a torn wire fence, with a city and the sea beyond' },
    { src: hilltopPair, alt: 'Two people sitting together on a grassy hilltop under a pale sky' },
];
