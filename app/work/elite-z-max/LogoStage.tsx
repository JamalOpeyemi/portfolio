"use client";

/* The big moment. The stage stays still while you scroll:
   the 15 turned-down logos flick past, then one solid block arrives,
   a cut draws the Z across it, and the block turns into real granite. */

import { useEffect, useRef } from "react";
import Image from "next/image";

const DIR = "/work/elite-z-max";
const MARKS = Array.from({ length: 15 }, (_, i) => `${DIR}/marks/${String(i + 1).padStart(2, "0")}.webp`);

// SPEED SETTING: how much scrolling the moment takes. Bigger number = slower.
const LENGTH = "h-[460svh]";

// Where the block sits inside each granite picture, as a share of the picture
const BLOCK = {
  phone: { ratio: 1170 / 1800, x: 0.482, y: 0.353, w: 0.74 },
  wide: { ratio: 2160 / 1350, x: 0.629, y: 0.435, w: 0.342 },
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const part = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
const soft = (x: number) => x * x * (3 - 2 * x);
// Never quite zero: the browser then prepares each layer before it is needed
const seen = (v: number) => String(Math.max(0.001, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export default function LogoStage() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const marks = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLParagraphElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const one = useRef<HTMLParagraphElement>(null);
  const granite = useRef<HTMLDivElement>(null);
  const meaning = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const T = track.current!;
    const S = stage.current!;
    const wide = matchMedia("(min-width: 768px)");
    // "willReadFrequently" keeps this small drawing off the graphics chip,
    // which would otherwise stutter the first time each new shape is drawn
    const ctx = canvas.current!.getContext("2d", { willReadFrequently: true })!;
    let p = 0;
    let raf = 0;
    let before = 0;
    let shown = -1;

    function show() {
      // 1. The turned-down logos, one at a time
      const n = Math.min(14, Math.floor(part(p, 0.02, 0.46) * 15));
      if (n !== shown) {
        shown = n;
        [...marks.current!.children].forEach((m, i) => {
          (m as HTMLElement).style.opacity = i === n ? "1" : "0";
        });
        number.current!.textContent = String(n + 1);
      }
      const away = 1 - soft(part(p, 0.46, 0.5));
      marks.current!.style.opacity = String(away);
      count.current!.style.opacity = String(away);

      // 2. One block, then the cut
      const arrive = soft(part(p, 0.49, 0.55));
      const real = soft(part(p, 0.77, 0.85));

      // Sand fills the cut and the block turns to stone colour
      const fill = soft(part(p, 0.69, 0.76));
      const tone = (a: number[], b: number[]) =>
        `rgb(${a.map((v, i) => Math.round(mix(v, b[i], fill))).join(" ")})`;
      if (real < 1)
        drawBlock(
          ctx,
          soft(part(p, 0.57, 0.69)),
          tone([244, 240, 232], [62, 62, 62]),
          tone([20, 20, 19], [236, 214, 166])
        );

      // 3. The flat logo travels to where the granite one stands, and becomes it
      const go = soft(part(p, 0.7, 0.8));
      const W = S.clientWidth;
      const H = S.clientHeight;
      const k = wide.matches ? BLOCK.wide : BLOCK.phone;
      const w = Math.max(W, H * k.ratio); // the picture covers the stage
      const h = w / k.ratio;
      const size = block.current!.offsetWidth;
      const x = go * ((W - w) / 2 + k.x * w - W / 2);
      const y = go * ((H - h) / 2 + k.y * h - H / 2);
      const s = mix(1, (k.w * w) / size, go) * mix(0.86, 1, arrive);
      block.current!.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${s})`;
      block.current!.style.opacity = seen(arrive * (1 - real));
      one.current!.style.opacity = seen(soft(part(p, 0.54, 0.6)) * (1 - soft(part(p, 0.72, 0.77))));
      granite.current!.style.opacity = seen(real);
      meaning.current!.style.opacity = seen(soft(part(p, 0.84, 0.92)));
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
      p = Math.abs(to - p) < 0.0004 ? to : p + (to - p) * (1 - Math.exp(-step / 0.09));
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
    const size = new ResizeObserver(show);
    size.observe(S);
    addEventListener("scroll", wake, { passive: true });
    return () => {
      size.disconnect();
      removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={track} className={`relative ${LENGTH} motion-reduce:hidden`}>
        <p className="sr-only">
          Fifteen early logos appear one after another. Then one solid block arrives, a cut draws a
          Z across it, and it turns into a granite block with a sand-coloured Z.
        </p>
        <div
          ref={stage}
          className="sticky top-14 h-[calc(100svh-3.5rem)] overflow-hidden md:top-16 md:h-[calc(100svh-4rem)]"
        >
          <div aria-hidden="true">
            <div
              ref={marks}
              className="absolute left-1/2 top-[44%] size-[min(64vw,46svh)] -translate-x-1/2 -translate-y-1/2"
            >
              {MARKS.map((src, i) => (
                // Already small, so no image resizing is needed
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                />
              ))}
            </div>
            <p
              ref={count}
              className="absolute inset-x-0 bottom-[7svh] text-center text-2xl font-semibold uppercase tracking-tight md:text-4xl"
            >
              No. <span ref={number} className="tabular-nums text-accent">1</span>. Turned down.
            </p>
            <div
              ref={block}
              className="absolute left-1/2 top-1/2 size-[min(64vw,46svh)] opacity-0 will-change-[opacity]"
            >
              <canvas ref={canvas} width={720} height={720} className="h-full w-full" />
            </div>
            <p
              ref={one}
              className="absolute inset-x-0 bottom-[7svh] text-center text-2xl font-semibold uppercase tracking-tight opacity-0 will-change-[opacity] md:text-4xl"
            >
              One block. <span className="text-accent">One cut.</span>
            </p>
          </div>
          <div ref={granite} aria-hidden="true" className="absolute inset-0 opacity-0 will-change-[opacity]">
            <Granite alt="" />
          </div>
          <p
            ref={meaning}
            className="absolute inset-x-6 bottom-[7svh] text-3xl font-semibold uppercase leading-[1.02] tracking-tight opacity-0 will-change-[opacity] md:inset-x-auto md:bottom-auto md:left-16 md:top-1/2 md:max-w-[34vw] md:-translate-y-1/2 md:text-[3.6vw]"
          >
            <Meaning />
          </p>
        </div>
      </div>

      {/* With reduced motion: the same story as still pictures */}
      <div className="hidden px-6 pt-14 motion-reduce:block md:px-16 md:pt-20">
        <div className="grid grid-cols-3 gap-8 md:grid-cols-5 md:gap-14" role="img" aria-label="The 15 early logos that were turned down.">
          {MARKS.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="aspect-square w-full object-contain" />
          ))}
        </div>
        <div className="relative mt-16 aspect-[1170/1800] md:aspect-[2160/1350]">
          <Granite alt="The final logo as a block of granite, with a sand-coloured Z cut through it." />
        </div>
        <p className="mt-8 text-3xl font-semibold uppercase leading-tight tracking-tight">
          <Meaning />
        </p>
      </div>
    </>
  );
}

function Meaning() {
  return (
    <>
      The block is what they make.{" "}
      <span className="text-accent">The joint is what their customers build.</span>
    </>
  );
}

function Granite({ alt }: { alt: string }) {
  return (
    <>
      <Image src={`${DIR}/block-phone.webp`} alt={alt} fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
      <Image src={`${DIR}/block-wide.webp`} alt={alt} fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
    </>
  );
}

/* The real logo shape. The gap is the same thickness all the way along,
   so one line drawn across the block makes the exact Z.
   Measured on the logo's own 200 x 200 grid. */
const LINE = [
  [-1, 58],
  [126, 58],
  [74, 142],
  [201, 142],
];
const LINE_LENGTH = 127 + Math.hypot(52, 84) + 127;

function drawBlock(ctx: CanvasRenderingContext2D, cut: number, stone: string, gap: string) {
  const unit = ctx.canvas.width / 200;
  ctx.setTransform(unit, 0, 0, unit, 0, 0);
  ctx.clearRect(0, 0, 200, 200);
  ctx.fillStyle = stone;
  ctx.beginPath();
  ctx.roundRect(0, 0, 200, 200, 18);
  ctx.fill();
  if (cut <= 0) return;
  ctx.strokeStyle = gap;
  ctx.lineWidth = 18;
  ctx.setLineDash(cut < 1 ? [cut * LINE_LENGTH, 1000] : []);
  ctx.beginPath();
  LINE.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.stroke();
}
