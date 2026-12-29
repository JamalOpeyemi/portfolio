"use client";

/* The big moment: one bottle never moves. The scent changes,
   and the whole room changes colour with it. */

import { useCallback, useRef } from "react";
import Image from "next/image";
import { part, seen, soft, useStage } from "./useStage";

const DIR = "/work/elysian";

// SPEED SETTING: how much scrolling the moment takes. Bigger number = slower.
const LENGTH = "h-[820svh]";
// SPEED SETTING: how slowly one scent becomes the next. Bigger = slower.
const EASE = 0.085;

// The words are the store's own. "at" is the point in the scroll (0 to 1).
const SCENTS = [
  { at: 0, file: "kemi", from: "Perfect Genesis", name: "Kemi", line: "Soft yet powerful.", wall: [58, 24, 78] },
  { at: 0.22, file: "regal-rouge", from: "Perfect Genesis", name: "Regal Rouge", line: "Presence before words.", wall: [96, 18, 32] },
  { at: 0.42, file: "sinclair", from: "Imprint", name: "Sinclair", line: "Young, bold, and magnetic.", wall: [24, 20, 18] },
  { at: 0.62, file: "first-rain", from: "Memory", name: "First Rain", line: "That first drop on dry earth.", wall: [52, 74, 98] },
  { at: 0.82, file: "silent-sunset", from: "Memory", name: "Silent Sunset", line: "Golden hour in stillness.", wall: [118, 78, 12] },
];

export default function ScentStage() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rooms = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);

  const draw = useCallback((p: number) => {
    let wall: number[] = SCENTS[0].wall;
    SCENTS.forEach((s, i) => {
      const come = i === 0 ? 1 : soft(part(p, s.at - EASE, s.at + EASE));
      const next = SCENTS[i + 1];
      const go = next ? soft(part(p, next.at - EASE, next.at + EASE)) : 0;
      wall = wall.map((v, c) => v + (s.wall[c] - v) * come);
      const room = rooms.current!.children[i] as HTMLElement;
      room.style.opacity = seen(come);
      // The whole room leans in very slightly from start to end, together
      room.style.transform = `scale(${1 + p * 0.06})`;
      const el = words.current!.children[i] as HTMLElement;
      el.style.opacity = seen(part(come, 0.5, 1) * (1 - part(go, 0, 0.5)));
      el.style.transform = `translateY(${(1 - come) * 40 - go * 40}px)`;
    });
    stage.current!.style.backgroundColor = `rgb(${wall.map(Math.round).join(" ")})`;
  }, []);
  useStage(track, stage, draw);

  return (
    <>
      <div ref={track} className={`relative ${LENGTH} motion-reduce:hidden`}>
        <div className="sr-only">
          <p>One reed diffuser stays still while its label and the room around it change colour.</p>
          <ul>
            {SCENTS.map((s) => (
              <li key={s.name}>
                {s.name}, {s.from} collection. {s.line}
              </li>
            ))}
          </ul>
        </div>
        <div
          ref={stage}
          aria-hidden="true"
          style={{ backgroundColor: "rgb(58 24 78)" }}
          className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden text-[#f5f0e8] md:top-16 md:h-[calc(100svh-4rem)] md:flex-row-reverse"
        >
          <div ref={rooms} className="relative min-h-0 flex-1 md:flex-none md:basis-1/2">
            {SCENTS.map((s) => (
              <div key={s.name} className="absolute inset-0 origin-[50%_70%] will-change-[opacity,transform]">
                <Room file={s.file} />
              </div>
            ))}
          </div>
          <div ref={words} className="relative h-52 shrink-0 md:h-auto md:flex-1">
            {SCENTS.map((s) => (
              <div
                key={s.name}
                className="absolute inset-0 flex flex-col justify-center px-6 will-change-transform md:px-16"
              >
                <Words {...s} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reduced motion: the five rooms, one after the other */}
      <div className="hidden motion-reduce:block">
        {SCENTS.map((s) => (
          <div
            key={s.name}
            style={{ backgroundColor: `rgb(${s.wall.join(" ")})` }}
            className="text-[#f5f0e8] md:flex md:flex-row-reverse"
          >
            <div className="relative aspect-[4/5] md:basis-1/2">
              <Room file={s.file} alt={`The ${s.name} reed diffuser in a room of the same colour.`} />
            </div>
            <div className="flex flex-1 flex-col justify-center px-6 py-10 md:px-16">
              <Words {...s} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Room({ file, alt = "" }: { file: string; alt?: string }) {
  return (
    <Image
      src={`${DIR}/scent-${file}.webp`}
      alt={alt}
      fill
      sizes="(min-width: 768px) 50vw, 100vw"
      loading="eager"
      className="object-cover object-[50%_60%]"
    />
  );
}

function Words({ from, name, line }: { from: string; name: string; line: string }) {
  return (
    <>
      <p className="text-base md:text-2xl">{from}</p>
      <p className="mt-1 font-serif text-[3.4rem] leading-[1.02] md:mt-4 md:text-[min(8.4vw,17svh)] md:leading-[0.95]">
        {name}
      </p>
      <p className="mt-3 text-lg leading-snug md:mt-8 md:text-3xl">{line}</p>
    </>
  );
}
