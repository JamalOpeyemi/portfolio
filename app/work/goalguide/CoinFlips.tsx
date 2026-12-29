"use client";

/* First version and redesign, back to back like a coin.
   They turn over as the row passes the middle of the screen, and back again
   on the way up. Tapping a phone turns that one. */

import { useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "framer-motion";

const DIR = "/work/goalguide";

const PAIRS = [
  { name: "Set a goal", old: "v1-goal", now: "create-goal" },
  { name: "See your money", old: "v1-dashboard", now: "goal-detail" },
  { name: "Take money out", old: "v1-withdraw", now: "withdraw" },
];

export default function CoinFlips() {
  const ref = useRef<HTMLDivElement>(null);
  const [turned, setTurned] = useState([false, false, false]);
  const past = useRef(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center end", "center start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const now = v > 0.52;
    if (now === past.current) return;
    past.current = now;
    setTurned([now, now, now]);
  });

  return (
    <>
      <div
        ref={ref}
        role="region"
        aria-label="First version and redesign of three screens"
        className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-6 pb-14 pt-2 motion-reduce:hidden md:grid md:grid-cols-3 md:gap-[6vw] md:overflow-visible md:px-16"
      >
        {PAIRS.map((pair, i) => (
          <div key={pair.name} className="w-[68vw] max-w-[20rem] shrink-0 snap-center md:w-auto md:max-w-none">
            <p className="text-2xl font-bold tracking-tight md:text-3xl">{pair.name}</p>
            <p className="mb-5 mt-1 text-base text-[#5b6b80] md:text-lg">
              {turned[i] ? "Redesign" : "First version"}
            </p>
            <button
              type="button"
              aria-label={`${pair.name}: showing the ${turned[i] ? "redesign" : "first version"}. Turn over.`}
              onClick={() => setTurned((t) => t.map((v, j) => (j === i ? !v : v)))}
              className="block w-full cursor-pointer rounded-[11%/5%] [perspective:1400px] focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-[#2457e6]"
            >
              <span
                className="relative block aspect-[750/1624] transition-transform duration-[1500ms] ease-[cubic-bezier(0.6,0,0.15,1)] will-change-transform [transform-style:preserve-3d]"
                style={{ transform: `rotateY(${turned[i] ? 180 : 0}deg)`, transitionDelay: `${i * 180}ms` }}
              >
                <Side file={pair.old} />
                <Side file={pair.now} back />
              </span>
            </button>
          </div>
        ))}
      </div>

      {/* With reduced motion: both versions side by side, nothing turns */}
      <div className="hidden space-y-16 px-6 motion-reduce:block md:px-16">
        {PAIRS.map((pair) => (
          <div key={pair.name}>
            <p className="mb-4 text-2xl font-bold tracking-tight">{pair.name}</p>
            <div className="grid max-w-3xl grid-cols-2 gap-5">
              <Still file={pair.old} name="First version" of={pair.name} />
              <Still file={pair.now} name="Redesign" of={pair.name} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Side({ file, back }: { file: string; back?: boolean }) {
  return (
    <span
      className={`absolute inset-0 block overflow-hidden rounded-[11%/5%] bg-white shadow-[0_30px_60px_-25px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.1)] [backface-visibility:hidden] ${back ? "[transform:rotateY(180deg)]" : ""}`}
    >
      <Image src={`${DIR}/${file}.webp`} alt="" fill sizes="(min-width: 768px) 28vw, 68vw" className="object-cover object-top" />
    </span>
  );
}

function Still({ file, name, of }: { file: string; name: string; of: string }) {
  return (
    <figure>
      <figcaption className="mb-3 text-base text-[#5b6b80]">{name}</figcaption>
      <Image src={`${DIR}/${file}.webp`} alt={`${of}, ${name.toLowerCase()}.`} width={750} height={1624} sizes="45vw" className="w-full rounded-[11%/5%] shadow-[0_0_0_1px_rgba(15,23,42,0.1)]" />
    </figure>
  );
}
