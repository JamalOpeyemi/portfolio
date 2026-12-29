import { useEffect, type RefObject } from "react";

// SPEED SETTING: how softly everything follows your scroll, in seconds.
const FOLLOW = 0.28;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const part = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
export const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
// Never quite zero: the browser then prepares each layer before it is needed
export const seen = (v: number) => String(Math.max(0.001, v));

/* A stage that stays still while you scroll past its long track.
   Calls draw with how far along you are (0 to 1), softly and both ways. */
export function useStage(
  track: RefObject<HTMLDivElement | null>,
  stage: RefObject<HTMLDivElement | null>,
  draw: (p: number) => void
) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const T = track.current!;
    const S = stage.current!;
    let p = 0;
    let raf = 0;
    let before = 0;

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
      if (p !== was) draw(p);
      if (p !== to) {
        before = now;
        raf = requestAnimationFrame(tick);
      } else before = 0;
    }
    const wake = () => {
      raf ||= requestAnimationFrame(tick);
    };
    const resized = () => draw(p);

    p = goal();
    draw(p);
    // Unpack every picture early, so none appears blank or late
    S.querySelectorAll("img").forEach((img) => img.decode().catch(() => {}));
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", resized);
    return () => {
      removeEventListener("scroll", wake);
      removeEventListener("resize", resized);
      cancelAnimationFrame(raf);
    };
  }, [track, stage, draw]);
}
