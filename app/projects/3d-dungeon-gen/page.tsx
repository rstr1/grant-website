import Link from 'next/link';
import ProjectPage from '@/app/lib/project-page';
import { Block, Divider, Paragraph } from '@/app/lib/components';
import { getProject } from '@/app/data/projects';
import { pageMetadata } from '@/app/lib/seo';

const project = getProject('3d-dungeon-gen');

export const metadata = pageMetadata(`/projects/${project.slug}`, project.title, project.blurb);

// ─── Data ─────────────────────────────────────────────────────────────────────

const PRINCIPLES = [
  { label: '[1]  UNIQUE',               desc: 'dungeon generation for the game should be unique in comparison to pre-existing methods' },
  { label: '[2]  ORGANIC',              desc: 'dungeon\'s facade should look organic and cavernous rather than blocky and grid-like' },
  { label: '[3]  CLAUSTROPHOBIC',       desc: 'dungeon corridors should be cramped and incite panic and fear in players' },
  { label: '[4]  MODULAR',              desc: 'map components/rooms should be modular and hot-swappable, ensuring for easy variation through multiple versions per module' },
  { label: '[5]  HEXAGONAL',            desc: 'rather than a typical square grid layout, the dungeon should sit on a hexagonal grid' },
  { label: '[6]  SEED DETERMINISM',     desc: 'dungeon generation should be deterministically done via a seed, allowing for easy recreation of levels' },
// { label: '[5]  xxxxx',               desc: '' },
// { label: '[5]  xxxxx',               desc: '' },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HexDungeonPage() {
    return (
        <ProjectPage
            title={<>3D Hexagonal<br />Procedural Generation</>}
            tags={['TypeScript', 'React', 'ThreeJS', 'Procedural Generation', 'Game Development']}
        >
            {/* ───────────────────── Body ────────────────────── */}
            <div className="px-[10%]">
                <div className="max-w-full mt-16 mx-20">

                {/* Overview */}
                <Block delay={350}>
                    <div className="grid md:grid-cols-3 gap-12 items-start">
                        <div className="md:col-span-1">
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">
                                What is this for?
                            </h2>
                            <Paragraph>
                                This project set out to visualise various methods of <b className="text-bone/80">hexagonal procedural map generation</b> for
                                a horror-comedy multiplayer co-op video game that I am still in the process of creating [<b className="text-bone/80"><Link href="/projects/project-billy"> Project Billy </Link></b>].
                            </Paragraph>
                            <Paragraph>
                                Existing games (<i> Lethal Company, REPO </i>) which sit in the same sub-genre as my game use a square-grid for their dungeon generation.
                                I wanted to innovate.
                            </Paragraph>
                            <Paragraph>
                                In Dungeon Drafting, I sought to integrate a hexagonal grid of random rooms with naturally carved caverns for an underground, abandoned
                                facility aesthetic.
                            </Paragraph>
                            <Paragraph>
                                Although this generation method didn&apos;t make it into the actual game, this project greatly helped in map design decisions.
                            </Paragraph>
                            {/* <Paragraph>
                            xxxxx
                            </Paragraph> */}
                        </div>

                        <div className="md:col-span-2 ml-10">
                            <div className="[direction:rtl] mr-10">
                                <h2 className="font-playfair text-bone/80 text-2xl mb-2">Dungeon Drafting</h2>
                                <p className="font-mono text-xs tracking-[0.12em] text-sage/85 uppercase mb-10">Design Principles</p>
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
                                {PRINCIPLES.map(({ label, desc }, i) => (
                                    <div
                                        key={label}
                                        className="look-at-me opacity-0 border-t-2 border-bone/10 pt-5"
                                        style={{ animationDelay: `${i * 60}ms` }}
                                    >
                                    <div className="font-mono text-xs tracking-[0.15em] uppercase text-bone/70 mb-2">{label}</div>
                                    <div className="font-mono text-sm text-bone/70 leading-relaxed">{desc}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </Block>
                <Divider/>
                <Block delay={350}>
                    <div className="grid md:grid-cols-3 gap-12 items-start">
                        {/* Description (left 2 columns) */}
                        <div className="md:col-span-2">
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">
                                Why hexagons?
                            </h2>
                            <Paragraph>
                                As the original setting for the game was underground, I wanted the procedurally generated levels to feel organic and naturally generated.
                                This meant avoiding the standard square-grid approach. Instead, the dungeon sits on a <b>hexagonal coordinate system</b>.
                                This, coupled with the cavern generation was supposed to create a more natural feel, however finding that balance between procedurally generated terrain
                                and pre-fabricated rooms ultimately proved too difficult.
                            </Paragraph>
                            <Paragraph>
                                This project also allows for customisation of room footprints, which can essentially allow you to generate and inspect 3D map, provided you select the
                                dimensions and doorways of the pre-fabricated rooms. It also generates deterministically from a seed ( same seed value -&gt; same map ).
                            </Paragraph>
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">
                                Reflections
                            </h2>
                            <Paragraph>
                                Working on this project helped refine the design principles for my video game, however the actual Dungeon Drafting page still remains useful
                                for 3D modelling purposes. The Room Editor page houses a 3D-axis legend, which helps consolidate Unity and Blender&apos;s differing axes labels for 3D modelling mismatches.
                            </Paragraph>
                        </div>

                        {/* Link to dungeon drafting */}
                        <div className="md:col-span-1 md:self-center flex justify-center">
                            <Link
                                href="https://dungeon.grant-dong.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-md group relative w-full max-w-sm flex flex-col gap-2 border-2 border-bone/50 bg-bone/[0.03] px-8 py-8 hover:border-light_green/70 hover:bg-light_green/[0.06] hover:-translate-y-1 hover:shadow-[0_0_40px_-8px] hover:shadow-light_green/40 transition-all duration-300"
                            >
                                <span className="flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.25em] uppercase text-light_green/80">
                                </span>
                                <span className="font-playfair text-bone/90 text-3xl leading-tight">
                                    Dungeon Drafting
                                </span>
                                <span className="font-mono text-sm text-sage/85 leading-relaxed">
                                    Generate a hexagonal dungeon with custom room footprints
                                </span>
                                <span className="flex items-center gap-3 mt-2 font-mono text-xs tracking-[0.2em] uppercase text-sage group-hover:text-light_green transition-colors duration-300">
                                    Try it out!
                                    <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">→</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </Block>
                <Divider/>
                </div>
                </div>
        </ProjectPage>
    );
}
