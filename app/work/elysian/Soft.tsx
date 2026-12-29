"use client";

/* The quiet movement on this page: words rise gently into place and photos
   settle slowly. Both follow the scroll, so they ease back out again too. */

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// SPEED SETTING: lower stiffness = slower and softer
const SPRING = { stiffness: 55, damping: 20, mass: 0.8 };
const ease = (x: number) => x * x * (3 - 2 * x);

export function Soft({ children, className }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 1", "start 0.7"] });
  const p = useSpring(scrollYProgress, SPRING);
  const opacity = useTransform(p, [0, 1], [0.001, 1], { ease });
  const y = useTransform(p, [0, 1], [36, 0], { ease });
  return (
    <div ref={box} className={className}>
      <motion.div
        style={{ opacity, y }}
        className="will-change-transform motion-reduce:!transform-none motion-reduce:!opacity-100"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function SlowPhoto({ children, className }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 1", "end 0.6"] });
  const p = useSpring(scrollYProgress, SPRING);
  const scale = useTransform(p, [0, 1], [1.12, 1], { ease });
  return (
    <div ref={box} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform motion-reduce:!transform-none">
        {children}
      </motion.div>
    </div>
  );
}
