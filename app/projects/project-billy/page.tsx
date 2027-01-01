import ProjectPage from '@/app/lib/project-page';
import { Block, Divider, MediaSlot, Paragraph } from '@/app/lib/components';
import { getProject } from '@/app/data/projects';
import { pageMetadata } from '@/app/lib/seo';

const project = getProject('project-billy');

export const metadata = pageMetadata(`/projects/${project.slug}`, project.title, project.blurb);

// ─── Data ─────────────────────────────────────────────────────────────────────
// To add media: drop files into /public/images/billy/ and fill in `src` below
// (rewrite `label` too, it's used as the alt text). Anything without a `src`
// is hidden, and the layout closes up around it.

const HERO = { label: 'Hero screenshot / trailer', src: '' };

const GALLERY: { label: string; src: string }[] = [];

const AT_A_GLANCE = [
  { label: 'Genre',    value: 'Horror-comedy co-op' },
  { label: 'Players',  value: '1–4 online' },
  { label: 'Engine',   value: 'Unity 6 (URP)' },
  { label: 'Started',  value: 'Nov 2025' },
];

const FEATURES = [
  {
    num: '01',
    title: 'Networking',
    points: [
      'Server-authoritative multiplayer for up to 4 players, built on FishNet.',
      'Steam integration: lobbies and in-game friend invites.',
      'Death handling: the run only ends when the whole party is down, so fallen players spectate.',
    ],
    media: { label: 'Lobby / multiplayer screenshot or network diagram', caption: '', src: '' },
  },
  {
    num: '02',
    title: 'Post-processing & Shaders',
    points: [
      'Custom URP render feature for the game\'s look: posterisation and Bayer dithering.',
      'Fog, palettes and lighting tuned for dark, low-light caves.',
      'A vertex-warping Shader Graph that makes enemies feel slightly wrong.',
    ],
    media: { label: 'Before / after post-processing', caption: '', src: '' },
  },
  {
    num: '03',
    title: 'Asset Design',
    points: [
      'Modelled and UV-unwrapped corridor pieces used by the level generator.',
      'Enemy models and textures, plus a preset tool to keep import settings consistent.',
      'Reusable light prefabs for moody corridor lighting.',
    ],
    media: { label: 'Model renders / asset sheet', caption: '', src: '' },
  },
  {
    num: '04',
    title: 'Creative Design',
    points: [
      'A cast of enemies and NPCs with personality, from Josh to the Troll King.',
      'Balancing scary and funny: tense, dark corridors, ridiculous monsters.',
    ],
    media: { label: 'Concept art / gameplay clip', caption: '', src: '' },
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProjectBillyPage() {
    return (
        <ProjectPage
            title="Project Billy"
            subtitle="a horror-comedy co-op game"
            tags={['C#', 'Unity', 'FishNet', 'Steamworks', 'Shaders / HLSL', 'Game Development', 'Blender']}
        >
            {/* ───────────────────── Body ────────────────────── */}
            <div className="px-[10%]">
                <div className="max-w-full mt-16 md:mx-20">

                {/* Overview */}
                <Block delay={350}>
                    <div className={`grid gap-12 items-start ${HERO.src ? 'md:grid-cols-3' : ''}`}>
                        <div>
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">Overview</h2>
                            <Paragraph>
                            Up to four friends descend into procedurally generated caves, scavenge loot and try
                            not to get eaten. It&apos;s meant to be scary, and then very silly.
                            </Paragraph>
                            <Paragraph>
                            I&apos;m building it with my friend <span className="text-bone/70">Alex</span>. It&apos;s
                            our first multiplayer game, and most of it is learning as we go.
                            </Paragraph>

                            <dl className={`grid grid-cols-2 ${HERO.src ? '' : 'md:grid-cols-4'} gap-x-6 gap-y-5 mt-10`}>
                                {AT_A_GLANCE.map(({ label, value }) => (
                                    <div key={label} className="border-t border-bone/10 pt-3">
                                        <dt className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-sage/85 mb-1">{label}</dt>
                                        <dd className="font-mono text-sm text-bone/70">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        {HERO.src && (
                            <div className="md:col-span-2">
                                <MediaSlot {...HERO} />
                            </div>
                        )}
                    </div>
                </Block>

                <Divider />

                {/* What I worked on */}
                <Block delay={400}>
                    <h2 className="font-playfair text-bone/80 text-2xl mb-2">What I worked on</h2>
                    <p className="font-mono text-xs tracking-[0.12em] text-sage/85 uppercase mb-12">My contributions</p>
                </Block>

                <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
                    {FEATURES.map(({ num, title, points, media }, i) => (
                        <div
                            key={title}
                            className={`look-at-me opacity-0 ${media.src ? 'md:col-span-2 grid md:grid-cols-5 gap-10 items-center' : ''}`}
                            style={{ animationDelay: `${450 + i * 80}ms` }}
                        >
                            {/* Text */}
                            <div className={`md:col-span-2 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                                <div className="font-mono text-xs tracking-[0.2em] text-light_green/90 mb-2">{num}</div>
                                <h3 className="font-playfair text-bone/80 text-xl mb-5">{title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {points.map((p) => (
                                        <li key={p} className="flex gap-3 font-geist text-sage leading-relaxed" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.95rem)' }}>
                                            <span className="text-light_green/90 select-none">—</span>
                                            <span>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Media */}
                            {media.src && (
                                <div className={`md:col-span-3 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                                    <MediaSlot label={media.label} caption={media.caption || undefined} src={media.src} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <Divider />

                {/* Gallery */}
                {GALLERY.length > 0 && (
                    <>
                        <Block delay={500}>
                            <h2 className="font-playfair text-bone/80 text-2xl mb-8">Gallery</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {GALLERY.map((item) => (
                                    <MediaSlot key={item.src} {...item} aspect="aspect-square" />
                                ))}
                            </div>
                        </Block>
                        <Divider />
                    </>
                )}
                </div>
            </div>
        </ProjectPage>
    );
}
