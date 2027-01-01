import { getProject } from '@/app/data/projects';
import { ogImage, ogSize } from '@/app/lib/og-image';

const project = getProject('project-billy');

export const alt = project.title;
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
    return ogImage(project.title, project.subtitle);
}
