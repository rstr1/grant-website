import Link from 'next/link';
import ProjectPage from '@/app/lib/project-page';
import { Paragraph } from '@/app/lib/components';
import { getProject } from '@/app/data/projects';
import { pageMetadata } from '@/app/lib/seo';

const project = getProject('rpicam-mjpeg');

export const metadata = pageMetadata(`/projects/${project.slug}`, project.title, project.blurb);


// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RpicamMjpegPage() {
    return (
        <ProjectPage
            title={<>
                    <Link href="https://github.com/goombado/rpicam-mjpeg" target="_blank" rel="noopener noreferrer">
                        rpicam-mjpeg
                    </Link>
                </>}
            titleSize="clamp(3rem, 8vw, 7rem)"
            tags={['C++', 'Drivers', 'Raspberry Pi', 'V4L2']}
        >
            {/* ───────────────────── Body ────────────────────── */}
            <section className="px-[10%] pb-40 mx-auto grid md:grid-cols-2 gap-12 items-start">

                {/* Overview */}
                <div
                    className="look-at-me opacity-0 mt-16 md:col-span-1 mx-10"
                    style={{ animationDelay: '300ms' }}
                >
                    <h2 className="font-mono text-sm tracking-[0.35em] uppercase text-sage/85 mb-6">
                        Overview
                    </h2>
                    <Paragraph>
                        <span className="text-bone/70">rpicam-mjpeg is a C++ camera driver for the Raspberry Pi, written as an extension
                        of the rpicam-apps suite.</span> It replicates and improves on the functionality of
                        RaspiMJPEG — the legacy MMAL-based driver that became unsupported from the
                        Raspberry Pi 4 onwards, when MMAL was replaced by the V4L2 camera API and libcamera.
                    </Paragraph>
                    <Paragraph>
                        The driver supports simultaneous multi-stream capture — a preview MJPEG stream,
                        a high-resolution image stream, and a RAW Bayer stream — controlled via a named
                        FIFO pipe, making it a drop-in backend for the RPi Cam Web Interface. It also
                        implements motion detection through a custom post-processing stage, matching the
                        behaviour users relied on in the old MMAL pipeline.
                    </Paragraph>

                    {/* GitHub link */}
                    <div className="look-at-me opacity-0 mt-20 w-full flex justify-center" style={{ animationDelay: '300ms' }}>
                        <Link
                            href="https://github.com/goombado/rpicam-mjpeg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 border border-bone/10 px-6 py-4 hover:border-light_green/40 transition-colors duration-300"
                        >
                            <span className="font-mono text-xs tracking-[0.2em] uppercase text-sage group-hover:text-bone/80 transition-colors duration-300">
                                View on GitHub
                            </span>
                            <span className="text-sage group-hover:text-light_green group-hover:translate-x-1 transition-all duration-300 text-sm">
                                →
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Background */}
                <div
                    className="look-at-me opacity-0 mt-16 md:col-span-1 mx-6"
                    style={{ animationDelay: '300ms' }}
                >
                    <p className="font-mono text-sm tracking-[0.35em] uppercase text-sage/85 mb-6">
                        Background
                    </p>
                    <Paragraph>
                        In 2013, Robert Tidey developed RaspiMjpeg, a software package capable of outputting 
                        multiple simultaneous data streams from the camera. It supported four core functionalities: 
                        full-resolution video recording; a resized preview stream; single image capture; and motion 
                        vector generation for motion detection.
                    </Paragraph>
                    <Paragraph>
                        Over time however, RaspiMjpeg became incompatible with newer Raspberry Pi models, and as a result, 
                        I, along with 5 other teammates undertook the task of learning about RaspiMjpeg and restoring its
                        capabilities by creating rpicam-mjpeg, an extension of the rpicam-apps suite.
                    </Paragraph>
                    <Paragraph>
                        We were also asked to address a known pain point among Raspberry Pi users — the slow capture time 
                        for still images — by improving the overall speed of the camera software. Compatibility with the 
                        Raspberry Pi web interface was an additional requirement. 
                    </Paragraph>
                    <Paragraph>
                        rpicam-mjpeg works best when in combination with silvanmelchior&apos;s 
                        <Link href="https://github.com/consiliumsolutions/RPi_Cam_Web_Interface/tree/p05c/install-changes" className="text-bone/80"> RPi_Cam_Web_Interface</Link>
                        , but can also work as a standalone app.
                    </Paragraph>
                </div>
            </section>
        </ProjectPage>
    );
}
