"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { albumData } from "../data/albums";
import AlbumList from "./album-list";

// Loaded only when the dive is shown, so the list doesn't download any 3D code.
const DiveScene = dynamic(() => import("./dive/dive-scene"), { ssr: false });

// Total scroll length of the dive, in vh.
const DIVE_VH = 1200;

// Stops THREE.Clock deprecation warning
if (typeof window !== 'undefined') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (args[0]?.toString().includes('THREE.Clock')) return;
    originalWarn(...args);
  };
}

type View = "dive" | "list";

function supportsWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

export default function Tierlist() {
  // null until we know what this browser supports and prefers.
  const [view, setView] = useState<View | null>(null);
  const [webgl, setWebgl] = useState(true);
  // `?album=KEY` opens the page at that album.
  const [openKey, setOpenKey] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const hasWebGL = supportsWebGL();
      const params = new URLSearchParams(window.location.search);
      const asked = params.get("view");
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setWebgl(hasWebGL);
      setOpenKey(params.get("album"));
      // Drop it from the URL once read, so refreshing doesn't repeat the dive.
      if (params.has("album")) {
        window.history.replaceState(null, "", asked ? `?view=${asked}` : window.location.pathname);
      }
      setView(!hasWebGL || asked === "list" || (calm && asked !== "dive") ? "list" : "dive");
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const toggle = () => {
    const next: View = view === "dive" ? "list" : "dive";
    setView(next);
    setOpenKey(null);
    window.history.replaceState(null, "", `?view=${next}`);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <h1 className="sr-only">Music tierlist</h1>

      {view && webgl && (
        <button
          type="button"
          onClick={toggle}
          className="fixed right-6 top-6 z-50 rounded-md bg-forest_deep/85 px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] text-bone backdrop-blur-sm transition-colors duration-300 hover:text-light_green md:right-10 md:top-8"
        >
          {view === "dive" ? "View as list" : "View in 3D"}
        </button>
      )}

      {view === "dive" && <Dive openKey={openKey} />}

      {view === "list" && (
        <div className="min-h-screen px-[10%] pb-40 pt-32">
          <p aria-hidden="true" className="font-playfair text-5xl font-bold text-bone sm:text-6xl">Music</p>
          <p className="mt-4 text-lg text-sage">Albums I&apos;ve rated, best first.</p>
          <AlbumList openKey={openKey} />
        </div>
      )}
    </>
  );
}

function Dive({ openKey }: { openKey: string | null }) {
  const diveSectionRef = useRef<HTMLDivElement>(null);

  return (
    <div id="scroll-container" data-overscroll="none"
      className="h-screen overflow-y-scroll overscroll-y-none scrollbar-hide motion-safe:animate-page-in"
    >
      <section ref={diveSectionRef} className="relative block" style={{ height: `${DIVE_VH}vh` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <DiveScene albums={albumData} sectionRef={diveSectionRef} openKey={openKey} />
        </div>
      </section>
    </div>
  );
}
