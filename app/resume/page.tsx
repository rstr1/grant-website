import Image from "next/image";
import { pageMetadata } from '@/app/lib/seo';
import Footer from '../footer';
import { FadeToFooter } from '@/app/lib/components';
import { dithered_background, gradient_background } from '@/app/lib/constants';


export const metadata = pageMetadata('/resume', 'Resume', 'Resume of Grant Dong, Computer Science and Finance graduate from the University of Sydney.');

export default function Resume() {

    return (
        <div id="deep-root">
            <div
            className="h-[20vh]"
            style={{
                background: `linear-gradient(to top, ${dithered_background}, ${gradient_background})`,
            }}
            />

            <div className="px-[10%] pb-4 text-center">
                <h1 className="font-mono text-xs tracking-[0.3em] uppercase text-sage/85">Resume</h1>
                <p className="mx-auto mt-4 max-w-[52ch] font-geist text-lg leading-relaxed text-sage">
                    Click to Download!
                </p>
            </div>

            <div className="flex justify-center items-center px-10 pb-10 opacity-80">
                <a href="/files/Grant_2026_Resume.pdf" download>
                    <Image
                        src="/images/Grant_2026_Resume.png"
                        alt="Download Grant Dong's resume as a PDF"
                        width="850"
                        height="1100"
                        className="rounded-lg border border-bone/10 opacity-0 animate-appearance-in transition-all duration-300 hover:border-light_green/40 look-at-me"
                    />
                </a>
            </div>

            <FadeToFooter className="h-[20vh]" />
            <Footer/>
        </div>
    );
}