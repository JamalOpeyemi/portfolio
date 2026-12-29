"use client";

/* The grey plan of the home page moves through the screen.
   Whatever passes the line becomes the finished store. */

import { useCallback, useRef } from "react";
import Image from "next/image";
import { part, seen, soft, useStage } from "./useStage";

const DIR = "/work/elysian";

// SPEED SETTING: how much scrolling the moment takes. Bigger number = slower.
const LENGTH = "h-[700svh]";

// Where each part of the home page starts, on a page 390 wide and 3000 tall
const PARTS = [
  { from: 0, title: "The feeling comes first.", text: "One warm photo and one button, before anything else." },
  { from: 844, title: "Then the scents.", text: "Ama reaches a product in one tap." },
  { from: 1601, title: "Then who is behind it.", text: "The story that helps Mrs. Bello trust a small brand." },
  { from: 2415, title: "Then a way to wander.", text: "Planned as moods, built as the founder’s own collections." },
];

export default function PlanStage() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const plan = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const real = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);

  const draw = useCallback((p: number) => {
    const w = view.current!.offsetWidth;
    const h = view.current!.offsetHeight;
    const pan = Math.max(0, (w * 3000) / 390 - h) * part(p, 0.1, 0.86);
    // The line comes down to the middle, waits there, then leaves at the bottom
    const k = 0.52 * soft(part(p, 0.03, 0.17)) + 0.48 * soft(part(p, 0.8, 0.97));
    const up = (1 - k) * h;
    plan.current!.style.transform = `translate3d(0,${-pan}px,0)`;
    clip.current!.style.transform = `translate3d(0,${-up}px,0)`;
    real.current!.style.transform = `translate3d(0,${up - pan}px,0)`;
    line.current!.style.transform = `translate3d(0,${k * h}px,0)`;
    line.current!.style.opacity = seen(part(k, 0, 0.05) * (1 - part(k, 0.95, 1)));

    const at = ((pan + k * h) / w) * 390;
    PARTS.forEach((item, i) => {
      const el = words.current!.children[i] as HTMLElement;
      const come = i === 0 ? 1 : soft(part(at, item.from - 80, item.from + 360));
      const next = PARTS[i + 1];
      const go = next ? soft(part(at, next.from - 80, next.from + 360)) : 0;
      el.style.opacity = seen(part(come, 0.5, 1) * (1 - part(go, 0, 0.5)));
      el.style.transform = `translateY(${(1 - come) * 36 - go * 36}px)`;
    });
  }, []);
  useStage(track, stage, draw);

  return (
    <>
      <div ref={track} className={`relative ${LENGTH} motion-reduce:hidden`}>
        <div className="sr-only">
          <p>The grey wireframe of the home page turns into the finished page, one part at a time.</p>
          <ol>
            {PARTS.map((x) => (
              <li key={x.title}>
                {x.title} {x.text}
              </li>
            ))}
          </ol>
        </div>
        <div
          ref={stage}
          aria-hidden="true"
          className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden md:top-16 md:h-[calc(100svh-4rem)] md:flex-row md:justify-between"
        >
          <div ref={words} className="relative h-44 shrink-0 md:h-auto md:flex-1">
            {PARTS.map((x) => (
              <div
                key={x.title}
                className="absolute inset-0 flex flex-col justify-center px-6 will-change-transform md:px-16"
              >
                <p className="font-serif text-[2.1rem] leading-[1.05] md:max-w-[9ch] md:text-[min(6.6vw,13svh)] md:leading-none">
                  {x.title}
                </p>
                <p className="mt-3 max-w-md text-base leading-snug md:mt-8 md:text-2xl">{x.text}</p>
              </div>
            ))}
          </div>
          <div ref={view} className="relative min-h-0 flex-1 overflow-hidden md:w-[min(38vw,72svh)] md:flex-none">
            <div ref={plan} className="absolute inset-x-0 top-0 will-change-transform">
              <Page file="home-wire" />
            </div>
            <div ref={clip} className="absolute inset-0 overflow-hidden will-change-transform">
              <div ref={real} className="absolute inset-x-0 top-0 will-change-transform">
                <Page file="home-real" />
              </div>
            </div>
            <div ref={line} className="absolute inset-x-0 top-0 -mt-[1.5px] h-[3px] bg-[#c4714a] will-change-transform" />
          </div>
        </div>
      </div>

      {/* Reduced motion: the plan and the finished page, side by side */}
      <div className="hidden grid-cols-2 gap-4 px-6 motion-reduce:grid md:mx-auto md:max-w-4xl md:gap-10">
        <Page file="home-wire" alt="Grey wireframe of the home page: headline, best sellers, story, shop by mood." />
        <Page file="home-real" alt="The finished home page in the same order, ending with shop by collection." />
      </div>
    </>
  );
}

/* The page is stored in six pieces, because one very tall picture makes phones stutter */
function Page({ file, alt = "" }: { file: string; alt?: string }) {
  return (
    <div>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <Image
          key={n}
          src={`${DIR}/${file}-${n}.webp`}
          alt={n === 1 ? alt : ""}
          width={780}
          height={1000}
          loading="eager"
          unoptimized
          className="-mb-px w-full"
        />
      ))}
    </div>
  );
}
