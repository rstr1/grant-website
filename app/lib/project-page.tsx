'use client';

import Link from 'next/link';
import Footer from '../footer';
import { useFadeIn } from './hooks';
import { Block, FadeToFooter } from './components';
import { dithered_background, gradient_background } from './constants';

/** Hero, divider and footer shared by every /projects/* page. */
export default function ProjectPage({
  title,
  subtitle,
  tags,
  titleSize = 'clamp(2.5rem, 6vw, 5.5rem)',
  children,
}: {
  title: React.ReactNode;
  subtitle?: string;
  tags: string[];
  titleSize?: string;
  children: React.ReactNode;
}) {
  useFadeIn();

  return (
    <div id="deep-root">
      <section
        className="h-[70vh] min-h-[40vh] flex flex-col justify-center items-center text-center px-[10%] pb-16 pt-36"
        style={{ background: `linear-gradient(to top, ${dithered_background}, ${gradient_background})` }}
      >
        <Block>
          <Link
            href="/projects"
            className="font-mono text-xs tracking-[0.3em] uppercase text-sage/85 hover:text-light_green transition-colors duration-300 mb-8 inline-block"
          >
            ← Projects
          </Link>
        </Block>

        <Block delay={100}>
          <h1
            className="font-playfair font-bold bg-gradient-to-r from-bone/90 to-bone/60 bg-clip-text text-transparent pb-4"
            style={{ fontSize: titleSize, lineHeight: 1.1 }}
          >
            {title}
          </h1>
          {subtitle && <p className="font-mono text-sm tracking-[0.15em] text-sage/85">{subtitle}</p>}
        </Block>

        <Block delay={200}>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-sage/85 border border-bone/10 px-3 py-1"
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

      {children}

      <FadeToFooter className="h-[40vh]" />
      <Footer />
    </div>
  );
}
