"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "../../components/useSafeReducedMotion";

const DIR = "/work/all-experience";
// SPEED SETTING: how softly things follow your scroll. Lower stiffness = softer.
const smooth = { stiffness: 75, damping: 20, mass: 0.6 };
const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);

/* ---------- The name: ALL EXPERIENCE closes up into ALLXPR ---------- */

const LETTERS = [..."ALL EXPERIENCE"];
const KEEP = new Set([0, 1, 2, 5, 6, 8]); // A L L · X P · R

export function NameCollapse({ font }: { font: string }) {
  const reduce = useSafeReducedMotion();
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 0.92", "center 0.34"] });
  const progress = useSpring(scrollYProgress, smooth);

  function place(value: number) {
    const el = line.current;
    if (!el) return;
    const spans = Array.from(el.children) as HTMLElement[];
    const kept = spans.filter((_, i) => KEEP.has(i));
    const total = kept.reduce((sum, s) => sum + s.offsetWidth, 0);
    const scale = Math.min(el.clientWidth / total, 2.4);
    const t = Math.min(1, Math.max(0, (value - 0.2) / 0.75));
    const k = soft(t);
    const gone = soft(Math.min(1, Math.max(0, value / 0.6)));
    let x = (el.clientWidth - total * scale) / 2;
    spans.forEach((s, i) => {
      if (!KEEP.has(i)) {
        s.style.opacity = String(1 - gone);
        return;
      }
      s.style.transform = `translateX(${(x - s.offsetLeft) * k}px) scale(${1 + (scale - 1) * k})`;
      x += s.offsetWidth * scale;
    });
  }

  useMotionValueEvent(progress, "change", (v) => place(reduce ? 1 : v));
  useEffect(() => {
    const now = () => place(reduce ? 1 : progress.get());
    now();
    document.fonts.ready.then(now);
    const size = new ResizeObserver(now);
    size.observe(line.current!);
    return () => size.disconnect();
  }, [reduce, progress]);

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden px-6 py-16 md:px-16 md:py-24"
    >
      <div
        ref={line}
        className={`${font} relative flex h-[2.6em] items-center justify-center whitespace-pre text-[length:calc((100vw_-_3rem)/10.6)] font-light leading-none md:text-[length:calc((100vw_-_8rem)/10.6)]`}
      >
        {LETTERS.map((c, i) => (
          <span key={i} className="block origin-left px-[0.045em]">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- The colour: three go out, one stays ---------- */

const colours = [
  { name: "Orange", hex: "#FF5B1F", note: "Too close to vibe coding.", stays: false },
  { name: "Lime", hex: "#C8FF3D", note: "", stays: false },
  { name: "Blue", hex: "#4D7CFF", note: "My first pick.", stays: false },
  { name: "Platinum", hex: "#C7CCD6", note: "The one that stayed.", stays: true },
];

export function ColourBands() {
  return (
    <ul className="border-t border-line">
      {colours.map((c) => (
        <Band key={c.name} {...c} />
      ))}
    </ul>
  );
}

function Band({ name, hex, note, stays }: (typeof colours)[number]) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: stays ? ["start 1", "center 0.62"] : ["center 0.64", "center 0.24"],
  });
  const progress = useSpring(scrollYProgress, smooth);
  const light = useTransform(progress, [0, 1], stays ? [0, 1] : [1, 0], { ease: soft });
  const words = (
    <span className="flex h-full items-center justify-between gap-6 px-6 md:px-16">
      <span className="text-[clamp(2.25rem,12vw,3rem)] font-medium uppercase leading-none tracking-tighter md:text-9xl">
        {name}
      </span>
      <span className="max-w-[8rem] text-right text-base leading-snug md:max-w-none md:text-2xl">
        {note}
      </span>
    </span>
  );
  return (
    <li ref={ref} className="relative h-[26svh] min-h-40 border-b border-line md:h-[34svh]">
      <div className="h-full text-foreground/60">{words}</div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 text-[#0a0a0b]"
        style={{ backgroundColor: hex, opacity: reduce ? 1 : light }}
      >
        {words}
      </motion.div>
    </li>
  );
}

/* ---------- A real board from Figma. On phones it stays readable and slides sideways ---------- */

export function Board({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <figure>
      <div
        role="region"
        aria-label={alt}
        tabIndex={0}
        className="overflow-x-auto px-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:px-16"
      >
        <Image
          src={`${DIR}/${src}`}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 768px) 100vw, 860px"
          className="w-[860px] max-w-none md:w-full"
        />
      </div>
      <figcaption
        aria-hidden="true"
        className="mt-5 px-6 font-mono text-xs uppercase tracking-widest text-foreground/60 md:hidden"
      >
        Swipe to see it all →
      </figcaption>
    </figure>
  );
}

/* ---------- The first opening beside the new one ---------- */

const openings = [
  { file: "opening-1", name: "First version", alt: "The first opening: the X stays still while its light fades on." },
  { file: "opening-2", name: "The redo", alt: "The new opening: you start inside the X, by its light, and glide back until all of it is in view." },
];

export function Openings() {
  const reduce = useSafeReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);

  function play() {
    wrap.current?.querySelectorAll("video").forEach((v) => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });
  }

  useEffect(() => {
    if (reduce || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        play();
      },
      { threshold: 0.5 }
    );
    seen.observe(wrap.current!);
    return () => seen.disconnect();
  }, [reduce]);

  return (
    <div className="mt-12 md:mt-16">
      <div ref={wrap} className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:gap-10">
        {openings.map((o) => (
          <figure key={o.file}>
            <figcaption className="mb-4 text-lg font-medium md:text-2xl">{o.name}</figcaption>
            <video
              muted
              playsInline
              preload="none"
              poster={`${DIR}/${o.file}.webp`}
              width={584}
              height={1264}
              aria-label={o.alt}
              className="block h-auto w-full border border-line"
            >
              <source src={`${DIR}/${o.file}.mp4`} type="video/mp4" />
            </video>
          </figure>
        ))}
      </div>
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={play}
          className="rounded-full border border-foreground/40 px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Play both
        </button>
      </div>
    </div>
  );
}
