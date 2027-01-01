'use client';

import Link from 'next/link';
import Footer from '../../footer';
import { useFadeIn } from '@/app/lib/hooks';
import { Block, Divider } from '@/app/lib/components';
import { dithered_background, gradient_background, project_hero_classname, body_text_classname } from '@/app/lib/constants';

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
    useFadeIn();

    return (
        <div id="deep-root">

            {/* ── Hero ── */}
            <section
                className={`${project_hero_classname}`}
                style={{
                    background: `linear-gradient(to top, ${dithered_background}, ${gradient_background})`,
                }}
            >
                {/* Breadcrumb */}
                <Block delay={0}>
                    <Link
                        href="/projects"
                        className="font-mono text-xs tracking-[0.3em] uppercase text-sage/60 hover:text-light_green transition-colors duration-300 mb-8 inline-block"
                    >
                        ← Projects
                    </Link>
                </Block>

                {/* Title */}
                <Block delay={100}>
                <h1
                    className="font-playfair font-bold bg-gradient-to-r from-bone/90 to-bone/60 bg-clip-text text-transparent"
                    style={{
                        fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                        lineHeight: 1.1
                    }}
                >
                    3D Hexagonal<br />Procedural Generation
                </h1>
                </Block>

                {/* Tags */}
                <Block delay={200}>
                <div 
                    className="look-at-me opacity-0 flex flex-wrap justify-center gap-2 mt-4"
                >
                    {['TypeScript', 'React', 'ThreeJS', 'Procedural Generation', 'Game Development'].map((tag) => (
                    <span
                        key={tag}
                        className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-sage/60 border border-bone/10 px-3 py-1"
                    >
                        {tag}
                    </span>
                    ))}
                </div>
                </Block>
            </section>

            {/* Full-width divider */}
            <div
                className="look-at-me opacity-0 border-t border-bone/10 mx-[10%]"
                style={{ animationDelay: '250ms' }}
            />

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
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                This project set out to visualise various methods of <b className="text-bone/80">hexagonal procedural map generation</b> for
                                a horror-comedy multiplayer co-op video game that I am still in the process of creating [<b className="text-bone/80"><Link href="/projects/project-billy"> Project Billy </Link></b>].
                            </p>
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                Existing games (<i> Lethal Company, REPO </i>) which sit in the same sub-genre as my game use a square-grid for their dungeon generation.
                                I wanted to innovate.
                            </p>
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                In Dungeon Drafting, I sought to integrate a hexagonal grid of random rooms with naturally carved caverns for an underground, abandoned
                                facility aesthetic.
                            </p>
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                Although this generation method didn't make it into the actual game, this project greatly helped in map design decisions.
                            </p>
                            {/* <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                            xxxxx
                            </p> */}
                        </div>

                        <div className="md:col-span-2 ml-10">
                            <div className="[direction:rtl] mr-10">
                                <h2 className="font-playfair text-bone/80 text-2xl mb-2">Dungeon Drafting</h2>
                                <p className="font-mono text-xs tracking-[0.12em] text-sage/60 uppercase mb-10">Design Principles</p>
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
                                {PRINCIPLES.map(({ label, desc }, i) => (
                                    <div
                                        key={label}
                                        className="look-at-me opacity-0 border-t-2 border-bone/10 pt-5"
                                        style={{ animationDelay: `${i * 60}ms` }}
                                    >
                                    <div className="font-mono text-xs tracking-[0.15em] uppercase text-bone/70 mb-2">{label}</div>
                                    <div className="font-mono text-sm text-bone/35 leading-relaxed">{desc}</div>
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
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                As the original setting for the game was underground, I wanted the procedurally generated levels to feel organic and naturally generated.
                                This meant avoiding the standard square-grid approach. Instead, the dungeon sits on a <b>hexagonal coordinate system</b>.
                                This, coupled with the cavern generation was supposed to create a more natural feel, however finding that balance between procedurally generated terrain
                                and pre-fabricated rooms ultimately proved too difficult.
                            </p>
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                This project also allows for customisation of room footprints, which can essentially allow you to generate and inspect 3D map, provided you select the
                                dimensions and doorways of the pre-fabricated rooms. It also generates deterministically from a seed ( same seed value -&gt; same map ).
                            </p>
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">
                                Reflections
                            </h2>
                            <p className={`${body_text_classname}`} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                Working on this project helped refine the design principles for my video game, however the actual Dungeon Drafting page still remains useful
                                for 3D modelling purposes. The Room Editor page houses a 3D-axis legend, which helps consolidate Unity and Blender's differing axes labels for 3D modelling mismatches.
                            </p>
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
                                <span className="font-mono text-sm text-sage/70 leading-relaxed">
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


            {/* ── Fade to footer ── */}
            <div
                className="h-[40vh]"
                style={{
                background: `linear-gradient(to bottom, ${dithered_background}, ${gradient_background})`,
                }}
            />

            <Footer />
        </div>
  );
}
