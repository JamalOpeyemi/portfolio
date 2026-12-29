"use client";

/* The sitemap: Home is the bottle, every page around it is a reed.
   The three terracotta reeds are the way to buy. */

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useSafeReducedMotion } from "../../components/useSafeReducedMotion";

const REEDS = [
  { page: "About", holds: "The story", x: 40, y: 168, foot: 171 },
  { page: "Shop", holds: "Every scent", x: 104, y: 106, foot: 175.5, buy: true },
  { page: "Product", holds: "Photos, scent, price", x: 180, y: 50, foot: 180, buy: true },
  { page: "Checkout", holds: "Cart to confirmed", x: 256, y: 106, foot: 184.5, buy: true },
  { page: "Contact", holds: "Questions", x: 320, y: 168, foot: 189 },
];

export default function Reeds() {
  const box = useRef<HTMLDivElement>(null);
  const still = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.8", "end 0.95"] });
  const p = useSpring(scrollYProgress, { stiffness: 75, damping: 20, mass: 0.6 });

  return (
    <div ref={box}>
    <svg
      viewBox="0 0 360 560"
      role="img"
      aria-label="Sitemap. Home leads to five pages: About, Shop, Product, Checkout and Contact. Shop, Product and Checkout are the way to buy."
      className="block w-full"
    >
      {REEDS.map((r, i) => (
        <Reed key={r.page} reed={r} order={i} p={p} still={still} />
      ))}
      {/* The bottle, drawn over the feet of the reeds */}
      <path d="M126 384q0-14 14-14h80q14 0 14 14v146q0 14-14 14h-80q-14 0-14-14z" fill="#e3cdb8" />
      <path d="M126 500h108v30q0 14-14 14h-80q-14 0-14-14z" fill="#d3ab7f" />
      <rect x="152" y="324" width="56" height="46" rx="3" fill="#b89a6a" />
      <rect x="152" y="358" width="56" height="4" fill="#98794a" />
      <rect x="126" y="398" width="108" height="104" fill="#2c1a0e" />
      <text x="180" y="456" textAnchor="middle" fontSize="31" fill="#f5f0e8" className="font-serif">
        Home
      </text>
      <text x="180" y="479" textAnchor="middle" fontSize="12.5" fill="#f5f0e8">
        First impression
      </text>
    </svg>
    </div>
  );
}

function Reed({
  reed,
  order,
  p,
  still,
}: {
  reed: (typeof REEDS)[number];
  order: number;
  p: MotionValue<number>;
  still: boolean | null;
}) {
  // The middle reed rises first, then its neighbours
  const wait = Math.abs(order - 2) * 0.12;
  const grow = useTransform(p, [wait, wait + 0.6], [0.02, 1]);
  const name = useTransform(p, [wait + 0.4, wait + 0.72], [0, 1]);
  const ink = reed.buy ? "#9a4a26" : "#2c1a0e";
  return (
    <>
      <motion.path
        d={`M${reed.foot} 340L${reed.x} ${reed.y}`}
        stroke={ink}
        strokeWidth={reed.buy ? 7 : 5}
        fill="none"
        style={{ pathLength: still ? 1 : grow }}
      />
      <motion.g style={{ opacity: still ? 1 : name }} textAnchor="middle" fill={ink}>
        <text x={reed.x} y={reed.y - 28} fontSize="19" className="font-serif">
          {reed.page}
        </text>
        <text x={reed.x} y={reed.y - 11} fontSize="11.5" fill="#2c1a0e">
          {reed.holds}
        </text>
      </motion.g>
    </>
  );
}
