'use client';

import Link from 'next/link';
import Footer from '../../footer';
import { useFadeIn } from '@/app/lib/hooks';
import { Block, Divider, MediaSlot } from '@/app/lib/components';
import { dithered_background, gradient_background, project_hero_classname, body_text_classname } from '@/app/lib/constants';

// ─── Data ─────────────────────────────────────────────────────────────────────
// To add media: drop files into /public/images/billy/ and set `src` on the MediaSlot.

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
    media: { label: 'Lobby / multiplayer screenshot or network diagram', caption: '' },
  },
  {
    num: '02',
    title: 'Post-processing & Shaders',
    points: [
      'Custom URP render feature for the game\'s look: posterisation and Bayer dithering.',
      'Fog, palettes and lighting tuned for dark, low-light caves.',
      'A vertex-warping Shader Graph that makes enemies feel slightly wrong.',
    ],
    media: { label: 'Before / after post-processing', caption: '' },
  },
  {
    num: '03',
    title: 'Asset Design',
    points: [
      'Modelled and UV-unwrapped corridor pieces used by the level generator.',
      'Enemy models and textures, plus a preset tool to keep import settings consistent.',
      'Reusable light prefabs for moody corridor lighting.',
    ],
    media: { label: 'Model renders / asset sheet', caption: '' },
  },
  {
    num: '04',
    title: 'Creative Design',
    points: [
      'A cast of enemies and NPCs with personality, from Josh to the Troll King.',
      'Balancing scary and funny: tense, dark corridors, ridiculous monsters.',
    ],
    media: { label: 'Concept art / gameplay clip', caption: '' },
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProjectBillyPage() {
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
                <Block delay={0}>
                    <Link
                        href="/projects"
                        className="font-mono text-xs tracking-[0.3em] uppercase text-sage/60 hover:text-light_green transition-colors duration-300 mb-8 inline-block"
                    >
                        ← Projects
                    </Link>
                </Block>

                <Block delay={100}>
                <h1
                    className="font-playfair font-bold bg-gradient-to-r from-bone/90 to-bone/60 bg-clip-text text-transparent"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 1.1 }}
                >
                    Project Billy
                </h1>
                <p className="font-mono text-sm tracking-[0.15em] text-sage/70 mt-4">
                    a horror-comedy co-op game
                </p>
                </Block>

                <Block delay={200}>
                <div className="look-at-me opacity-0 flex flex-wrap justify-center gap-2 mt-6">
                    {['C#', 'Unity', 'FishNet', 'Steamworks', 'Shaders / HLSL', 'Game Development', 'Blender'].map((tag) => (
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

            <div
                className="look-at-me opacity-0 border-t border-bone/10 mx-[10%]"
                style={{ animationDelay: '250ms' }}
            />

            {/* ───────────────────── Body ────────────────────── */}
            <div className="px-[10%]">
                <div className="max-w-full mt-16 md:mx-20">

                {/* Overview */}
                <Block delay={350}>
                    <div className="grid md:grid-cols-3 gap-12 items-start">
                        <div className="md:col-span-1">
                            <h2 className="font-playfair text-bone/80 text-2xl mb-6">Overview</h2>
                            <p className={body_text_classname} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                            Up to four friends descend into procedurally generated caves, scavenge loot and try
                            not to get eaten. It&apos;s meant to be scary, and then very silly.
                            </p>
                            <p className={body_text_classname} style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}>
                            I&apos;m building it with my friend <span className="text-bone/70">Alex</span>. It&apos;s
                            our first multiplayer game, and most of it is learning as we go.
                            </p>

                            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 mt-10">
                                {AT_A_GLANCE.map(({ label, value }) => (
                                    <div key={label} className="border-t border-bone/10 pt-3">
                                        <dt className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-sage/50 mb-1">{label}</dt>
                                        <dd className="font-mono text-sm text-bone/70">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="md:col-span-2">
                            <MediaSlot label="Hero screenshot / trailer" />
                        </div>
                    </div>
                </Block>

                <Divider />

                {/* What I worked on */}
                <Block delay={400}>
                    <h2 className="font-playfair text-bone/80 text-2xl mb-2">What I worked on</h2>
                    <p className="font-mono text-xs tracking-[0.12em] text-sage/60 uppercase mb-12">My contributions</p>
                </Block>

                <div className="flex flex-col gap-20">
                    {FEATURES.map(({ num, title, points, media }, i) => (
                        <div
                            key={title}
                            className="look-at-me opacity-0 grid md:grid-cols-5 gap-10 items-center"
                            style={{ animationDelay: `${450 + i * 80}ms` }}
                        >
                            {/* Text */}
                            <div className={`md:col-span-2 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                                <div className="font-mono text-xs tracking-[0.2em] text-light_green/70 mb-2">{num}</div>
                                <h3 className="font-playfair text-bone/80 text-xl mb-5">{title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {points.map((p) => (
                                        <li key={p} className="flex gap-3 font-geist text-sage leading-relaxed" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.95rem)' }}>
                                            <span className="text-light_green/60 select-none">—</span>
                                            <span>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Media */}
                            <div className={`md:col-span-3 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                                <MediaSlot label={media.label} caption={media.caption || undefined} />
                            </div>
                        </div>
                    ))}
                </div>

                <Divider />

                {/* Gallery */}
                <Block delay={500}>
                    <h2 className="font-playfair text-bone/80 text-2xl mb-8">Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <MediaSlot label="Image" aspect="aspect-square" />
                        <MediaSlot label="Image" aspect="aspect-square" />
                        <MediaSlot label="Image" aspect="aspect-square" />
                    </div>
                </Block>

                <Divider />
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
