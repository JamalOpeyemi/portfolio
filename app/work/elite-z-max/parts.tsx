"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useSafeReducedMotion } from "../../components/useSafeReducedMotion";

const DIR = "/work/elite-z-max";

/* ---------- The promise: each worry flips into its answer ---------- */

export function Promise() {
  return (
    <div>
      <p className="sr-only">Short loads became: Full loads. Late delivery became: On time.</p>
      <div aria-hidden="true" className="text-[11.8vw] font-bold uppercase leading-none tracking-tighter md:text-[12.2vw]">
        <Flip from="Short loads" to="Full loads." />
        <Flip from="Late delivery" to="On time." />
      </div>
    </div>
  );
}

// Turns over as the line passes the middle of the screen, and back again on the way up
function Flip({ from, to }: { from: string; to: string }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [answered, setAnswered] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center end", "center start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setAnswered(v > 0.46));
  const on = answered || reduce;
  return (
    <div ref={ref} className="h-[1.04em] overflow-hidden whitespace-nowrap">
      <div
        className={`h-full transition-transform duration-[1300ms] ease-[cubic-bezier(0.6,0,0.15,1)] motion-reduce:transition-none ${on ? "-translate-y-full" : ""}`}
      >
        <div className={`flex h-full items-center transition-opacity duration-1000 ${on ? "opacity-0" : "opacity-50"}`}>{from}</div>
        <div className="flex h-full items-center">{to}</div>
      </div>
    </div>
  );
}

/* ---------- Before and after: drag the slanted line, or use the arrow keys ---------- */

export function BeforeAfter() {
  const [at, setAt] = useState(50);
  // The line leans at the same angle as the Z in the logo
  const lean = 19;
  const x = -lean + (at / 100) * (100 + lean * 2);
  return (
    <div>
      <div className="mb-4 flex justify-between px-6 text-xl font-semibold uppercase tracking-tight md:px-16 md:text-3xl">
        <span>Before</span>
        <span className="text-accent">After</span>
      </div>
      <div className="relative aspect-[1440/900] overflow-hidden has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-[#7a5e33]">
        <Image
          src={`${DIR}/home-after.webp`}
          alt="The home page after: Full loads in very large type across the whole screen, with the tipper truck below."
          fill
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `polygon(0 0, ${x + lean}% 0, ${x - lean}% 100%, 0 100%)` }}
        >
          <Image
            src={`${DIR}/home-before.webp`}
            alt="The home page before: small headline on a dark panel beside the same photo."
            fill
            sizes="100vw"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#d4b483]"
          style={{
            clipPath: `polygon(${x + lean - 0.5}% 0, ${x + lean + 0.5}% 0, ${x - lean + 0.5}% 100%, ${x - lean - 0.5}% 100%)`,
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d4b483] text-xl text-[#141413] md:size-16 md:text-2xl"
          style={{ left: `${Math.min(94, Math.max(6, x))}%` }}
        >
          ↔
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label="Compare the home page before and after"
          aria-valuetext={`${at}% before, ${100 - at}% after`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
    </div>
  );
}
