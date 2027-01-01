export type Status = 'in-progress' | 'complete' | 'archived' | 'concept';

export interface Project {
    slug: string;
    title: string;
    /** One-liner for the projects page. */
    subtitle: string;
    /** Longer description for the home page. */
    blurb: string;
    tags: string[];
    status: Status;
    year: string;
}

/** Used by both the home page and /projects. */
export const PROJECTS: Project[] = [
    {
        slug: 'project-billy',
        title: 'Project Billy',
        subtitle: 'Horror-comedy multiplayer co-op game',
        blurb: 'Horror-comedy co-op game where up to four friends descend into procedurally generated caves, scavenge loot and try not to get eaten.',
        tags: ['C#', 'Unity', 'FishNet', 'Blender'],
        status: 'in-progress',
        year: '2025',
    },
    {
        slug: '3d-dungeon-gen',
        title: '3D Hex Dungeon Gen',
        subtitle: 'Procedural dungeon generation with hexagonal tiling',
        blurb: 'Procedural dungeon generation sitting on a hexagonal grid. Built to test and explore various dungeon generation algorithms for world-gen in my WIP video game.',
        tags: ['TypeScript', 'React', 'Three.js', 'Procedural Gen'],
        status: 'archived',
        year: '2026',
    },
    {
        slug: 'rpicam-mjpeg',
        title: 'rpicam-mjpeg',
        subtitle: 'Raspberry Pi driver replicating & improving on deprecated features',
        blurb: 'Raspberry Pi camera driver reviving and extending the previously deprecated features from RaspiMJPEG, written against V4L2 and the libcamera stack.',
        tags: ['C++', 'Raspberry Pi', 'V4L2', 'libcamera'],
        status: 'complete',
        year: '2024',
    },
];

export function getProject(slug: string): Project {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) throw new Error(`No project called "${slug}" in app/data/projects.ts`);
    return project;
}
