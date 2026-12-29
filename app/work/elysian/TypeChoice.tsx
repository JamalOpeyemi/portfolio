"use client";

/* The store's own choice: pick a type and the photo changes */

import { useState } from "react";
import Image from "next/image";
import { SlowPhoto } from "./Soft";

const TYPES = [
  { name: "Diffuser", file: "scent-kemi", alt: "Kemi as a reed diffuser, among purple flowers." },
  { name: "Car diffuser", file: "kemi-car", alt: "Kemi as a small car diffuser, hanging from a purple cord." },
];

export default function TypeChoice({ children }: { children: React.ReactNode }) {
  const [picked, pick] = useState(1);
  return (
    <div className="md:grid md:grid-cols-2 md:items-center">
      <div className="py-24 md:py-0">
        {children}
        <div role="group" aria-label="Type of Kemi" className="mt-10 flex flex-wrap gap-3 px-6 md:mt-14 md:px-16">
          {TYPES.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={i === picked}
              onClick={() => pick(i)}
              className={`rounded-full border border-[#2c1a0e] px-6 py-3.5 text-lg transition-colors duration-500 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#9a4a26] md:px-8 md:text-xl ${
                i === picked ? "bg-[#2c1a0e] text-[#f5f0e8]" : "hover:bg-[#edd9c8]"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <SlowPhoto className="aspect-[2/3] md:aspect-auto md:h-[calc(100svh-4rem)]">
        {TYPES.map((t, i) => (
          <Image
            key={t.name}
            src={`/work/elysian/${t.file}.webp`}
            alt={i === picked ? t.alt : ""}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-cover transition-opacity duration-[1600ms] ease-[cubic-bezier(0.6,0,0.15,1)] motion-reduce:transition-none ${
              i === 0 || i === picked ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </SlowPhoto>
    </div>
  );
}
