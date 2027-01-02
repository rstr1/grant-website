'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { PROJECTS } from './data/projects';
import { useMediaQuery } from './lib/hooks';
import { IconGitHub, IconLinkedIn, IconMail, IconDisc } from './lib/icons';

const ModelViewer = dynamic(() => import('./lib/model-viewer'), { ssr: false });

const SECTIONS = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'photography', label: 'Photography' },
    { id: 'music', label: 'Music' },
    { id: 'resume', label: 'Resume' },
];

const LINKS = [
    { href: 'https://github.com/rstr1', label: 'GitHub', Icon: IconGitHub },
    { href: 'https://linkedin.com/in/grant-dong/', label: 'LinkedIn', Icon: IconLinkedIn },
    { href: 'mailto:grantdong.work@gmail.com', label: 'Email', Icon: IconMail },
    { href: 'https://open.spotify.com/user/grantdingdong?si=374a5a1946a540e9', label: 'Spotify', Icon:IconDisc },
];


function useActiveSection() {
    const [active, setActive] = useState(SECTIONS[0].id);

    useEffect(() => {
        let rafId: number | null = null;

        const update = () => {
            rafId = null;
            const line = window.innerHeight * 0.4;
            let current = SECTIONS[0].id;

            SECTIONS.forEach(({ id }) => {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= line) current = id;
            });

            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;

            setActive(current);
        };

        const onScroll = () => {
            if (rafId === null) rafId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, []);

    return active;
}

function SideNav({ active }: { active: string }) {
    return (
        <nav
            aria-label="Page sections"
            className="hidden lg:block static h-auto w-auto border-0 shadow-none font-geist mt-10 mb-4"
        >
            <ul>
                {SECTIONS.map(({ id, label }) => {
                    const on = active === id;
                    return (
                        <li key={id}>
                            <a href={`#${id}`} className="group flex items-center py-3">
                                <span
                                    className={`mr-4 h-px transition-all duration-300 ${
                                        on ? 'w-16 bg-bone' : 'w-8 bg-sage/40 group-hover:w-16 group-hover:bg-bone'
                                    }`}
                                />
                                <span
                                    className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                                        on ? 'text-bone' : 'text-sage group-hover:text-bone'
                                    }`}
                                >
                                    {label}
                                </span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

function Section({
    id,
    label,
    hideHeading = false,
    children,
}: {
    id: string;
    label: string;
    hideHeading?: boolean;
    children: React.ReactNode;
}) {
    return (
        <section
            id={id}
            aria-label={hideHeading ? label : undefined}
            aria-labelledby={hideHeading ? undefined : `${id}-heading`}
            className="block min-h-0 justify-start text-base scroll-mt-24 mb-24 lg:mb-32"
        >
            {!hideHeading && (
                <h2
                    id={`${id}-heading`}
                    className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-bone"
                >
                    {label}
                    <span className="hidden h-px flex-1 bg-sage/15 lg:block" />
                </h2>
            )}
            {children}
        </section>
    );
}

function Paragraph({ children }: { children: React.ReactNode }) {
    return <p className="mb-4 max-w-[68ch] text-lg leading-relaxed text-sage">{children}</p>;
}

function Em({ children }: { children: React.ReactNode }) {
    return <strong className="font-medium text-bone">{children}</strong>;
}

type Favourite = { key: string; title: string; artist: string; cover: string };

export default function Home({ favourites }: { favourites: Favourite[] }) {
    const active = useActiveSection();
    // The heart is hidden below Tailwind's `lg`, so don't download its 3D code there.
    const showModel = useMediaQuery('(min-width: 1024px)');

    return (
        <div id="home-root" className="relative min-h-screen bg-forest font-geist text-sage selection:bg-light_green/25">

            <div className="relative z-20 mx-auto max-w-6xl px-6 md:px-20 xl:max-w-7xl 2xl:max-w-[96rem] 2xl:px-24 lg:flex lg:gap-16 xl:gap-24">
                <header className="pt-28 pb-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-28">
                    <div className="relative z-10">
                        <h1 className="text-4xl font-semibold tracking-tight text-bone sm:text-7xl">
                            <span className="block overflow-clip pb-[0.12em] -mb-[0.12em]">
                                <span className="block motion-safe:animate-reveal-line">Grant Dong</span>
                            </span>
                        </h1>
                        <p className="mt-3 text-lg font-mono text-bone/80 motion-safe:animate-page-in [animation-delay:200ms]">
                            Software Engineer
                        </p>
                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-sage motion-safe:animate-page-in [animation-delay:320ms]">
                            Bachelor of Advanced Computing &amp;<br />Bachelor of Commerce
                        </p>

                        <div className="motion-safe:animate-page-in [animation-delay:440ms]">
                            <SideNav active={active} />
                        </div>
                    </div>

                    <div className="relative z-0 hidden lg:block lg:min-h-0 lg:flex-1 lg:-mt-24 lg:mr-0 lg:py-0 lg:pr-12">
                        <div className="relative h-full w-full">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[95%] -translate-x-1/2 -translate-y-1/2"
                                style={{
                                    background:
                                        'radial-gradient(closest-side, rgba(111,196,155,0.18), rgba(111,196,155,0.07) 55%, transparent 100%)',
                                }}
                            />
                            <div className="relative h-full w-full">
                                {showModel && <ModelViewer />}
                            </div>
                        </div>
                    </div>

                    <ul className="mt-12 flex items-center gap-5 lg:mt-2 motion-safe:animate-page-in [animation-delay:560ms]">
                        {LINKS.map(({ href, label, Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    aria-label={label}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className="block p-1 text-sage transition-colors duration-300 hover:text-light_green"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            </li>
                        ))}
                    </ul>

                </header>

                <main className="lg:w-[56%] lg:py-28">
                    <Section id="about" label="About" hideHeading>
                        <Paragraph>
                            Hi there, I&apos;m <Em>Grant!</Em> I&apos;m a software engineer and I love learning and creating new things.
                        </Paragraph>
                        <Paragraph>
                            In 2026, I completed my <Em>Bachelor of Advanced Computing</Em> &amp; <Em>Bachelor of Commerce</Em> at <Em>USYD</Em>.
                        </Paragraph>
                        <Paragraph>
                            I&apos;ve spent the past 5 years pouring myself into some of the most interesting units available: <Em>machine learning</Em>, <Em>cybersecurity</Em> and <Em>cloud computing</Em> on the computer science side, with <Em>corporate finance</Em> and <Em>portfolio management</Em> on the commerce side.
                        </Paragraph>
                        <Paragraph>
                            In my free time, I tend to work on <Em>side-projects</Em> and love seeking out <Em>new music</Em>. Given the option though, I&apos;d rather be outside with friends: <Em>fishing</Em>, <Em>hiking</Em>, <Em>taking photos</Em>, anything that keeps me grounded.
                        </Paragraph>
                    </Section>

                    <Section id="projects" label="Projects">
                        <ul className="group/list">
                            {PROJECTS.map(({ slug, year, title, blurb, tags }) => (
                                <li
                                    key={slug}
                                    className="mb-3 transition-opacity duration-300 lg:group-hover/list:opacity-50 lg:hover:!opacity-100"
                                >
                                    <Link
                                        href={`/projects/${slug}`}
                                        className="group block rounded-lg p-4 pl-10 transition-colors duration-300 hover:bg-sage/5 hover:shadow-lg hover:outline-light_green"
                                    >
                                        <div className="flex items-baseline gap-4">
                                            <span className="font-mono text-xs uppercase tracking-[0.15em] text-sage/85">
                                                {year}
                                            </span>
                                            <h3 className="font-medium text-bone transition-colors duration-300 group-hover:text-light_green">
                                                {title}
                                            </h3>
                                        </div>
                                        <p className="mt-2 text-sm leading-relaxed text-sage">{blurb}</p>
                                        <ul className="mt-3 flex flex-wrap gap-2">
                                            {tags.map((tag) => (
                                                <li
                                                    key={tag}
                                                    className="rounded-full bg-light_green/10 px-3 py-1 font-mono text-xs text-light_green"
                                                >
                                                    {tag}
                                                </li>
                                            ))}
                                        </ul>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="/projects"
                            className="mt-4 inline-block text-lg font-mono text-bone transition-colors duration-300 hover:text-light_green"
                        >
                            All projects →
                        </Link>
                    </Section>

                    <Section id="photography" label="Photography">
                        <Paragraph>
                            A small collection of my favourite shots.
                        </Paragraph>
                        <Link
                            href="/photography"
                            className="inline-block text-lg font-mono text-bone transition-colors duration-300 hover:text-light_green"
                        >
                            Check out pics →
                        </Link>
                    </Section>

                    <Section id="music" label="Music">
                        <Paragraph>
                            I rate and sometimes review the albums I listen to.
                        </Paragraph>
                        <ul className="mb-6 mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                            {favourites.map(({ key, title, artist, cover }) => (
                                <li key={key}>
                                    <Link href={`/tierlist?album=${key}`} className="group block">
                                        <Image
                                            src={cover}
                                            alt=""
                                            width={300}
                                            height={300}
                                            className="aspect-square w-full rounded-lg border border-bone/10 object-cover transition-colors duration-300 group-hover:border-light_green/40"
                                        />
                                        <span className="mt-3 block text-sm font-medium leading-snug text-bone transition-colors duration-300 group-hover:text-light_green">
                                            {title}
                                        </span>
                                        <span className="block text-sm text-sage">{artist}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/tierlist"
                            className="inline-block text-lg font-mono text-bone transition-colors duration-300 hover:text-light_green"
                        >
                            Explore the tierlist →
                        </Link>
                    </Section>

                    <Section id="resume" label="Resume">
                        <Paragraph>
                            I like pulling things apart to see how they work, then building my own. I&apos;m looking for a graduate or junior role in <Em>software</Em> or <Em>finance</Em>, ideally somewhere with hard problems and people who don&apos;t mind a lot of questions.
                        </Paragraph>
                        <div className="flex flex-wrap gap-6">
                            <Link
                                href="/resume"
                                className="text-lg font-mono text-bone transition-colors duration-300 hover:text-light_green"
                            >
                                View resume →
                            </Link>
                            <a
                                href="/files/Grant_2026_Resume.pdf"
                                download
                                className="text-lg font-mono text-bone transition-colors duration-300 hover:text-light_green ml-auto"
                            >
                                Download PDF →
                            </a>
                        </div>
                    </Section>

                    <p className="pb-10 font-mono text-sm text-sage/85">
                        © Grant Dong {new Date().getFullYear()}
                    </p>
                </main>
            </div>
        </div>
    );
}
