"use client";

/* The big moment: Henry's whole trip in one phone, inside one ring.
   The stage stays still while you scroll. The ring fills, a bad day comes,
   the ring holds, then it closes and everything turns green. */

import { useEffect, useRef } from "react";
import Image from "next/image";

const DIR = "/work/goalguide";

// SPEED SETTING: how much scrolling the moment takes. Bigger number = slower.
const LENGTH = "h-[680svh]";

// Each screen, and the point in the scroll (0 to 1) where it appears
const SCREENS = [
  { file: "create-goal", at: 0 },
  { file: "autosave-setup", at: 0.15 },
  { file: "notifications", at: 0.29 },
  { file: "goal-detail", at: 0.48 },
  { file: "money-added", at: 0.57 },
  { file: "budget-nudge", at: 0.68 },
  { file: "goal-almost", at: 0.83 },
  { file: "goal-reached", at: 0.915, melt: true },
];

// SPEED SETTING: how slowly one screen gives way to the next. Bigger = slower.
const EASE = 0.032;
// SPEED SETTING: how softly everything follows your scroll, in seconds.
const FOLLOW = 0.2;

const LINES = [
  { at: 0, when: "Day 1", text: "Henry wants $2,000 for a trip to Paris." },
  { at: 0.15, when: "Set once", text: "Auto-save does the remembering." },
  { at: 0.29, when: "Months go by", text: "No willpower needed. The ring just fills." },
  { at: 0.48, when: "Over halfway", text: "Got a little extra? Add it any time." },
  { at: 0.68, when: "A bad day", text: "Food goes $30 over. The app offers $30 from Fun. Paris is safe." },
  { at: 0.83, when: "Month 7", text: "Paris trip complete." },
];

// How much is saved at each point in the scroll
const MONEY = [
  [0.29, 0],
  [0.46, 1240],
  [0.57, 1240],
  [0.62, 1290],
  [0.8, 1290],
  [0.91, 2000],
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const part = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
// Never quite zero: the browser then prepares each layer before it is needed
const seen = (v: number) => String(Math.max(0.001, v));

function saved(p: number) {
  for (let i = 1; i < MONEY.length; i++) {
    const [a, from] = MONEY[i - 1];
    const [b, to] = MONEY[i];
    if (p < b) return from + (to - from) * soft(part(p, a, b));
  }
  return 2000;
}

const blend = (a: number[], b: number[], k: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;

export default function TripStage() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const green = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const screens = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const T = track.current!;
    const S = stage.current!;
    // "willReadFrequently" keeps this drawing off the graphics chip,
    // which would otherwise stutter the first time each new shape is drawn
    const ctx = canvas.current!.getContext("2d", { willReadFrequently: true })!;
    let p = 0;
    let raf = 0;
    let before = 0;
    let drawn = "";

    function ring(share: number, k: number) {
      const key = share.toFixed(4) + k.toFixed(3);
      if (key === drawn) return;
      drawn = key;
      const size = ctx.canvas.width;
      const w = size * 0.075;
      const r = (size - w) / 2;
      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = w;
      ctx.lineCap = "round";
      ctx.strokeStyle = blend([222, 229, 243], [54, 146, 90], k);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.stroke();
      if (share < 0.002) return;
      ctx.strokeStyle = blend([36, 87, 230], [255, 255, 255], k);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * share);
      ctx.stroke();
    }

    // Shows the current item of a list, easing between neighbours both ways
    function pick(box: HTMLElement, list: { at: number; melt?: boolean }[], cover: boolean) {
      list.forEach((item, i) => {
        const el = box.children[i] as HTMLElement;
        const come = i === 0 ? 1 : soft(part(p, item.at - EASE, item.at + EASE));
        const next = list[i + 1];
        const go = next ? soft(part(p, next.at - EASE, next.at + EASE)) : 0;
        if (cover) {
          // The new screen rises over the old one, which sinks back behind it
          // (the last one is the same screen turning green, so it melts in place)
          el.style.opacity = item.melt ? seen(come) : "1";
          el.style.transform = `translateY(${item.melt ? 0 : (1 - come) * 101}%) scale(${next?.melt ? 1 : 1 - go * 0.08})`;
        } else {
          // Words swap places
          el.style.opacity = seen(clamp(come * 2 - 1) * (1 - clamp(go * 2)));
          el.style.transform = `translateY(${(1 - come) * 44 - go * 44}px)`;
        }
      });
    }

    function show() {
      const money = saved(p);
      const k = soft(part(p, 0.885, 0.955));
      ring(money / 2000, k);
      amount.current!.textContent = "$" + Math.round(money).toLocaleString("en-US");
      green.current!.style.opacity = seen(k);
      words.current!.style.color = blend([15, 23, 42], [255, 255, 255], k);
      pick(screens.current!, SCREENS, true);
      pick(lines.current!, LINES, false);
    }

    const goal = () =>
      clamp(
        (parseFloat(getComputedStyle(S).top) - T.getBoundingClientRect().top) /
          Math.max(1, T.offsetHeight - S.offsetHeight)
      );
    function tick(now: number) {
      raf = 0;
      const step = before ? Math.min(0.05, (now - before) / 1000) : 1 / 60;
      const to = goal();
      const was = p;
      p = Math.abs(to - p) < 0.0004 ? to : p + (to - p) * (1 - Math.exp(-step / FOLLOW));
      if (p !== was) show();
      if (p !== to) {
        before = now;
        raf = requestAnimationFrame(tick);
      } else before = 0;
    }
    const wake = () => {
      raf ||= requestAnimationFrame(tick);
    };

    p = goal();
    show();
    // Unpack every picture early, so none appears blank or late
    screens.current!.querySelectorAll("img").forEach((img) => img.decode().catch(() => {}));
    addEventListener("scroll", wake, { passive: true });
    return () => {
      removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={track} className={`relative ${LENGTH} motion-reduce:hidden`}>
        <div className="sr-only">
          <p>
            One phone shows Henry&rsquo;s whole trip while a ring around it fills from $0 to $2,000.
          </p>
          <ol>
            {LINES.map((l) => (
              <li key={l.when}>
                {l.when}: {l.text}
              </li>
            ))}
          </ol>
        </div>
        <div
          ref={stage}
          aria-hidden="true"
          className="sticky top-14 h-[calc(100svh-3.5rem)] overflow-hidden bg-[#eef1f7] md:top-16 md:h-[calc(100svh-4rem)]"
        >
          <div ref={green} className="absolute inset-0 bg-[#157a3a] opacity-0 will-change-[opacity]" />

          <div
            ref={words}
            className="relative z-10 px-6 pt-6 text-[#0f172a] md:absolute md:left-16 md:top-1/2 md:w-[33vw] lg:w-[37vw] md:-translate-y-1/2 md:p-0"
          >
            <p className="flex items-baseline gap-3 whitespace-nowrap md:flex-col md:gap-4 font-bold tabular-nums leading-none tracking-[-0.06em]">
              <span ref={amount} className="text-[17.5vw] md:text-[9.6vw]">
                $0
              </span>
              <span className="text-lg font-medium tracking-tight md:text-2xl">of $2,000</span>
            </p>
            <div ref={lines} className="relative mt-3 h-[5.5rem] md:mt-6 md:h-36 lg:mt-8 lg:h-44">
              {LINES.map((l, i) => (
                <div
                  key={l.when}
                  className={`absolute inset-x-0 top-0 will-change-[opacity,transform] ${i ? "opacity-0" : ""}`}
                >
                  <p className="text-sm font-semibold opacity-80 md:text-lg">{l.when}</p>
                  <p className="mt-1 text-lg font-semibold leading-snug tracking-tight text-balance md:mt-2 md:text-2xl md:leading-tight lg:text-4xl">
                    {l.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* The phone, inside its ring */}
          <div className="absolute left-1/2 top-[calc(17.5vw+9.5rem)] w-[min(66vw,46svh)] -translate-x-1/2 md:left-[74%] md:top-1/2 md:w-[min(35svh,24vw)] md:-translate-y-1/2">
            <canvas
              ref={canvas}
              width={900}
              height={900}
              className="absolute left-1/2 top-1/2 w-[142%] max-w-none -translate-x-1/2 -translate-y-1/2 md:w-[250%]"
            />
            <div
              ref={screens}
              className="relative aspect-[750/1624] overflow-hidden rounded-[11%/5%] bg-[#0f172a] shadow-[0_0_0_6px_#0f172a,0_30px_60px_-20px_rgba(15,23,42,0.5)]"
            >
              {SCREENS.map((s, i) => (
                <div
                  key={s.file}
                  className="absolute inset-0 overflow-hidden rounded-[11%/5%] will-change-[opacity,transform]"
                  style={{ transform: i ? "translateY(101%)" : undefined }}
                >
                  <Image src={`${DIR}/${s.file}.webp`} alt="" fill loading="eager" sizes="(min-width: 768px) 24vw, 66vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* With reduced motion: the same trip as still pictures */}
      <ol className="hidden bg-[#eef1f7] px-6 py-16 motion-reduce:grid motion-reduce:gap-16 md:grid-cols-3 md:px-16">
        {[
          { file: "create-goal", ...LINES[0], alt: "The set a goal screen: Paris trip, $2,000, in 7 months." },
          { file: "budget-nudge", ...LINES[4], alt: "The budget screen offers to move $30 from Fun to Food." },
          { file: "goal-reached", ...LINES[5], alt: "The goal reached screen: a full green ring at $2,000." },
        ].map((s) => (
          <li key={s.file}>
            <p className="text-sm font-semibold">{s.when}</p>
            <p className="mb-6 mt-1 text-2xl font-semibold leading-tight tracking-tight">{s.text}</p>
            <Image src={`${DIR}/${s.file}.webp`} alt={s.alt} width={750} height={1624} sizes="(min-width: 768px) 30vw, 90vw" className="w-full rounded-[11%/5%]" />
          </li>
        ))}
      </ol>
    </>
  );
}
