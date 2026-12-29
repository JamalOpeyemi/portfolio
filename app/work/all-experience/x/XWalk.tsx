"use client";

/* The one big moment on this page. The real grey wireframe of Home has an empty
   box in it. Scrolling turns that box into the X, brings its light on, carries
   you through the middle, and lands on the finished Home page in the same place.

   x-paint.ts is the drawing code from the ALLXPR website. This file only decides
   where the camera and the light are for each point of the scroll. */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { View } from "./x-paint";

const DIR = "/work/all-experience";

// SPEED SETTING: how much scrolling the walk takes. Bigger number = slower.
const LENGTH = "h-[580svh]";
// SPEED SETTING: how softly everything follows your scroll, in seconds.
const FOLLOW = 0.2;

// Where the empty box sits inside each wireframe, as a share of its height
const BOX = {
  phone: { ratio: 390 / 844, top: 73 / 844, bottom: 510 / 844 },
  wide: { ratio: 1440 / 900, top: 88 / 900, bottom: 540 / 900 },
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const part = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const REST = 190; // camera distance when the X is at rest
const BEHIND = 430; // how far the finished page is behind the X
const END = 150; // how close the camera comes to the finished page

// Camera distance along the way: it lingers near the X, goes through, then slows down
const PATH = [
  [0, REST], [0.12, 160], [0.28, 72], [0.4, 0], [0.5, -80],
  [0.62, -150], [0.78, -228], [0.94, END - BEHIND], [1, END - BEHIND],
];
function along(p: number) {
  const n = PATH.findIndex(([a]) => p <= a);
  const i = n < 1 ? (n === 0 ? 1 : PATH.length - 1) : n;
  const slope = (k: number) =>
    k < 1 || k > PATH.length - 3
      ? 0
      : (PATH[k + 1][1] - PATH[k - 1][1]) / (PATH[k + 1][0] - PATH[k - 1][0]);
  const [a, A] = PATH[i - 1];
  const [b, B] = PATH[i];
  const w = b - a;
  const t = (p - a) / w;
  const u = t * t;
  const q = u * t;
  return (
    (2 * q - 3 * u + 1) * A +
    (q - 2 * u + t) * w * slope(i - 1) +
    (3 * u - 2 * q) * B +
    (q - u) * w * slope(i)
  );
}

export default function XWalk() {
  const [flat, setFlat] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const T = track.current!;
    const S = stage.current!;
    const F = frame.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wide = matchMedia("(min-width: 768px)");
    let worker: Worker | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let drawn = false;
    let stopped = false;
    let sharp = 1;
    let p = 0;
    let raf = 0;
    let before = 0;

    function view(): View {
      const W = S.clientWidth;
      const H = S.clientHeight;
      const kind = wide.matches ? BOX.wide : BOX.phone;
      const w = F.offsetWidth;
      const h = F.offsetHeight;
      const top = (H - h) / 2; // the page is centred on the stage
      const tall = (kind.bottom - kind.top) * h;
      const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))) * sharp;
      const f = (tall * 1.25 * REST) / 96;

      const on = part(p, 0.16, 0.32); // the light coming on
      const go = part(p, 0.32, 0.94); // the walk
      const turn = soft(part(go, 0, 0.27));
      const free = 1 - turn;
      const run = soft(part(go, 0.22, 0.52));
      const rise = part(go, 0.66, 0.9) ** 2;
      const s = soft(on);
      const boardH = (h * END) / f / 2;
      return {
        w: Math.round(W * d),
        h: Math.round(H * d),
        f: f * d,
        at: [
          (W / 2) * d,
          mix(top + ((kind.top + kind.bottom) / 2) * h, top + h / 2, turn) * d,
        ],
        cam: along(go),
        turn: [0.42 * free, 0.16 * free],
        lamp: [0, rise * boardH * 2.2, mix(0, 26 - BEHIND, run) + rise * 50],
        light: s,
        reach: 0.1 + s * 1.7 + part(on, 0.7, 1) * 7,
        edge: 0.1 + s * 0.8,
        swell: 0,
        core: 1,
        haze: 1 - soft(part(go, 0.68, 0.9)),
        glint: mix(-1, 1, part(go, 0.05, 0.42)),
        low: [2, 3, 0],
        board: [(w * END) / f / 2, boardH, -BEHIND],
        spot: 1.4 * soft(part(go, 0.5, 0.66)),
        even: soft(part(go, 0.68, 0.9)),
        there: soft(part(go, 0.5, 0.62)),
      };
    }

    function show() {
      // Until the X is ready, the wireframe simply stays
      const lit = drawn ? 1 : 0;
      box.current!.style.opacity = String(1 - lit * soft(part(p, 0.05, 0.19)));
      paper.current!.style.opacity = String(1 - lit * soft(part(p, 0.23, 0.4)));
      // Never quite zero: the browser then prepares it before it is needed
      done.current!.style.opacity = String(Math.max(0.001, soft(part(p, 0.93, 0.985))));
      if (worker) worker.postMessage(view());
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

    async function begin() {
      // Unpack the finished page early, so it never arrives late
      done.current!.querySelectorAll("img").forEach((img) => {
        img.loading = "eager";
        img.decode().catch(() => {});
      });
      canvas = document.createElement("canvas");
      canvas.className = "absolute inset-0 h-full w-full";
      if (!("transferControlToOffscreen" in canvas) || !window.Worker) return setFlat(true);
      holder.current!.append(canvas);
      const off = canvas.transferControlToOffscreen();
      worker = new Worker(new URL("./x.worker.ts", import.meta.url), { type: "module" });
      worker.onerror = () => setFlat(true);
      worker.onmessage = async ({ data }) => {
        if (stopped) return;
        if (data === "no") setFlat(true);
        if (data === "ready") {
          show();
          hang();
        }
        if (data === "drawn") {
          drawn = true;
          show();
        }
        if (data === "slow" && sharp > 0.6) {
          sharp = Math.max(0.6, sharp * 0.88);
          show();
        }
      };
      worker.postMessage({ canvas: off }, [off]);
    }
    // The finished page, handed to the painter so it hangs behind the X
    async function hang() {
      try {
        const file = wide.matches ? "home-wide" : "home-phone";
        const blob = await (await fetch(`${DIR}/${file}.webp`)).blob();
        const picture = await createImageBitmap(blob);
        if (!stopped) worker?.postMessage({ picture }, [picture]);
      } catch {
        /* the page's own picture still arrives at the end */
      }
    }

    // Nothing is loaded or drawn until the visitor is getting close
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        p = goal();
        begin();
      },
      { rootMargin: "120% 0px" }
    );
    near.observe(T);
    const size = new ResizeObserver(show);
    size.observe(S);
    const swap = () => {
      if (worker) hang();
    };
    wide.addEventListener("change", swap);
    addEventListener("scroll", wake, { passive: true });

    return () => {
      stopped = true;
      near.disconnect();
      size.disconnect();
      wide.removeEventListener("change", swap);
      removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
      worker?.terminate();
      canvas?.remove();
    };
  }, []);

  // Without 3D graphics, or with reduced motion: the same three steps as still pictures
  const stills = (
    <div className="space-y-6 px-6 pb-20 md:px-16">
      <Pictures name="wire" alt="The grey wireframe of the ALLXPR home page, with an empty box labelled: The X, lit from its centre." />
      <Pictures name="x" alt="The finished X: four metal arms with a point of light at the centre." />
      <Pictures name="home" alt="The finished ALLXPR home page: the lit X above the words Experience is the product." />
    </div>
  );
  if (flat) return stills;

  return (
    <>
      <div ref={track} className={`relative ${LENGTH} motion-reduce:hidden`}>
        <p className="sr-only">
          As you scroll, the empty box in the grey wireframe of the ALLXPR home page becomes a
          metal X. Its light comes on, you pass through the middle, and the finished home page
          is on the other side.
        </p>
        <div
          ref={stage}
          aria-hidden="true"
          className="sticky top-14 h-[calc(100svh-3.5rem)] overflow-hidden bg-background md:top-16 md:h-[calc(100svh-4rem)]"
        >
          <div ref={holder} className="absolute inset-0" />
          {/* The page itself: always whole, always in the same place, grey or finished */}
          <div
            ref={frame}
            className="absolute left-1/2 top-1/2 aspect-[390/844] w-[min(100vw,calc((100svh-3.5rem)*390/844))] -translate-x-1/2 -translate-y-1/2 md:aspect-[1440/900] md:w-[min(100vw,calc((100svh-4rem)*1.6))]"
          >
            <div ref={paper} className="absolute inset-0">
              <div className="absolute inset-x-0 top-0 h-[8.65%] overflow-hidden md:h-[9.78%]">
                <Wire className="top-0 h-[1156%] md:h-[1022.7%]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-[39.57%] overflow-hidden md:h-[40%]">
                <Wire className="bottom-0 h-[252.7%] md:h-[250%]" />
              </div>
            </div>
            <div
              ref={box}
              className="absolute inset-x-0 bottom-[39.57%] top-[8.65%] overflow-hidden md:bottom-[40%] md:top-[9.78%]"
            >
              <Wire className="top-[-16.7%] h-[193.1%] md:top-[-19.47%] md:h-[199.1%]" />
            </div>
            <div ref={done} className="absolute inset-0 opacity-0 will-change-[opacity]">
              <Both name="home" />
            </div>
          </div>
        </div>
      </div>
      <div className="hidden motion-reduce:block">{stills}</div>
    </>
  );
}

/* A slice of the wireframe. Three slices sit exactly where one whole picture would. */
function Wire({ className }: { className: string }) {
  return (
    <span className={`absolute inset-x-0 block ${className}`}>
      <Both name="wire" />
    </span>
  );
}

function Both({ name }: { name: "wire" | "home" }) {
  return (
    <>
      <Image src={`${DIR}/${name}-phone.webp`} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="md:hidden" />
      <Image src={`${DIR}/${name}-wide.webp`} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden md:block" />
    </>
  );
}

function Pictures({ name, alt }: { name: "wire" | "x" | "home"; alt: string }) {
  return (
    <>
      <Image
        src={`${DIR}/${name}-phone.webp`}
        alt={alt}
        width={name === "x" ? 1600 : 780}
        height={name === "x" ? 1560 : 1688}
        sizes="(min-width: 768px) 1px, 100vw"
        className="w-full md:hidden"
      />
      <Image
        src={`${DIR}/${name}-wide.webp`}
        alt={alt}
        width={name === "x" ? 2016 : 2400}
        height={name === "x" ? 1260 : 1500}
        sizes="(min-width: 768px) 100vw, 1px"
        className="hidden w-full md:block"
      />
    </>
  );
}
