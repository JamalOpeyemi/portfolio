// Paints the X in the background, so the page never waits for it.
// It draws only the newest moment and skips any it was too late for.
import { painter, type Paint, type View } from "./x-paint";

const page = self as unknown as {
  postMessage(m: unknown): void;
  onmessage: ((e: MessageEvent) => void) | null;
};
let paint: Paint | null = null;
let last: View | null = null;
let kept: ImageBitmap | null = null;
let due = false;
let slow = 0;
let count = 0;

function draw() {
  due = false;
  if (!last || !paint) return;
  const from = performance.now();
  paint.show(last);
  // Now and then, time a drawing. Slower devices get a slightly softer picture.
  if (count++ % 8 === 0) {
    paint.wait();
    slow = performance.now() - from > 17 ? slow + 1 : Math.max(0, slow - 1);
    if (slow >= 3) {
      slow = 0;
      page.postMessage("slow");
    }
  }
  if (count === 1) page.postMessage("drawn");
}

page.onmessage = async ({ data }) => {
  if (data.canvas) {
    const canvas = data.canvas as OffscreenCanvas;
    paint = await painter(canvas);
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      paint = null;
    });
    canvas.addEventListener("webglcontextrestored", async () => {
      paint = await painter(canvas);
      if (kept) paint?.picture(kept);
      draw();
    });
    page.postMessage(paint ? "ready" : "no");
    return;
  }
  if (data.picture) {
    kept = data.picture;
    paint?.picture(data.picture);
    draw();
    return;
  }
  last = data;
  if (!due) {
    due = true;
    if ("requestAnimationFrame" in self) requestAnimationFrame(draw);
    else setTimeout(draw);
  }
};
