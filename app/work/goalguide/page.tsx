import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { projects } from "../../data/projects";
import CaseEnding from "../../components/CaseEnding";
import CoinFlips from "./CoinFlips";
import TripStage from "./TripStage";
import UserFlow from "./UserFlow";

// GoalGuide's own interface font, loaded on this page only
const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "GoalGuide",
  description:
    "People don’t quit their goals, they just stop showing up. GoalGuide is a savings app that keeps going for them.",
};

const DIR = "/work/goalguide";
const PROTOTYPE =
  "https://www.figma.com/proto/8pObec7UvEDsKrhZdb8okN/Goal-Guide?node-id=843-1354&starting-point-node-id=843%3A1354&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1";

const facts = [
  ["Project", "Savings and budgeting app"],
  ["Role", "UX/UI designer, working alone"],
  ["Work", "Research, testing, design, prototype"],
  ["Tools", "Figma"],
];

const personas = [
  {
    name: "Henry",
    who: "24, final-year student and intern",
    wants: "Wants to budget properly and finally save enough to travel.",
  },
  {
    name: "Elliot",
    who: "44, line cook, studying data analytics",
    wants: "Wants to cut food and transport costs while juggling work, a bootcamp and family.",
  },
];

export default function GoalGuidePage() {
  const index = projects.findIndex((p) => p.slug === "goalguide");
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <div className={`theme-goalguide ${inter.className}`}>
        {/* Opening: a ring that never closed */}
        <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between gap-10 overflow-hidden bg-[#2457e6] px-6 pb-9 pt-8 text-white md:min-h-[calc(100svh-4rem)] md:px-16 md:pb-14 md:pt-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute -right-[50vw] -top-[12vw] w-[118vw] md:-right-[13vw] md:-top-[13vw] md:w-[62vw]"
          >
            <circle cx="100" cy="100" r="88" fill="none" stroke="#3c6cf0" strokeWidth="17" />
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#fff"
              strokeWidth="17"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="62 100"
              transform="rotate(204 100 100)"
              className="gg-stops"
            />
          </svg>
          <Link
            href="/work"
            className="relative self-start font-mono text-xs uppercase tracking-widest transition-opacity hover:opacity-75"
          >
            ← All work
          </Link>
          <div className="relative">
            <h1 className="max-w-[11ch] text-[13.4vw] font-bold leading-[0.94] tracking-[-0.055em] md:max-w-none md:text-[min(6.9vw,11.5svh)]">
              People don’t quit <br className="hidden md:block" />
              their goals. <br className="hidden md:block" />
              They just stop <br className="hidden md:block" />
              showing up.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-snug md:mt-8 md:max-w-xl md:text-2xl">
              So I designed GoalGuide, a savings app that keeps going for them.
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:px-16 md:py-20">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-[#5b6b80]">{label}</dt>
                <dd className="mt-1 text-base font-semibold leading-snug md:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The problem */}
        <div className="pb-28 pt-12 md:pb-44 md:pt-24">
          <Words title="Then the excitement wears off.">
            I interviewed people, ran surveys and studied other apps. Budgeting was a chore, saving
            slipped, and linking a bank felt risky. But what people felt most was this: after
            the first weeks, nothing kept them going.
          </Words>
        </div>

        {/* Who it is for */}
        <div className="bg-white py-28 md:py-44">
          <Words title="Two people I designed for." />
          <div className="mt-16 grid gap-20 px-6 md:mt-24 md:grid-cols-2 md:gap-[6vw] md:px-16">
            {personas.map((p) => (
              <div key={p.name}>
                <h3 className="text-[24vw] font-bold leading-[0.85] tracking-[-0.07em] text-[#2457e6] md:text-[14vw]">
                  {p.name}
                </h3>
                <p className="mt-6 text-xl font-semibold leading-snug tracking-tight md:mt-9 md:text-3xl">{p.who}</p>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-[#42506a] md:text-xl">{p.wants}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shaping it */}
        <div className="md:grid md:grid-cols-2 md:items-stretch">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[100svh]">
            <Image
              src={`${DIR}/paper.webp`}
              alt="My hand sketching app screens in pencil, with more sheets of sketches behind."
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-white py-20 md:py-28">
            <Words small title="Five ideas for every screen, on paper first.">
              Then I turned the strongest parts into grey screens and tested them with people. They
              got lost during sign-up, so I added steps at the top.
            </Words>
            <div className="mt-12 grid grid-cols-2 gap-5 px-6 md:gap-8 md:px-16">
              <Wire file="wire-before" name="Before testing" alt="Grey link a bank screen with only a back button at the top." />
              <Wire file="wire-after" name="After" alt="The same grey screen with four steps at the top, two of them done." />
            </div>
          </div>
        </div>

        {/* The redesign */}
        <div className="pb-16 pt-28 md:pb-28 md:pt-44">
          <Words title="Then I designed it again.">
            My first version was a set of separate screens. The redesign follows one journey, from the
            first tap to a goal reached. I also darkened four colours so every word is easy to read.
          </Words>
          <div className="mt-14 md:mt-20">
            <CoinFlips />
          </div>
        </div>

        {/* The user flow */}
        <div className="bg-white py-28 md:py-44">
          <Words title="One line from welcome to goal reached.">
            Everything else joins it, or leaves it, where it happens.
          </Words>
          <div className="mt-14 px-6 md:mt-24 md:px-16">
            <UserFlow />
          </div>
        </div>

        {/* The trip */}
        <TripStage />

        {/* Taking money out */}
        <div className="bg-white py-28 md:py-44">
          <Words title="Life happens. You see the cost first.">
            People need their money back sometimes. GoalGuide doesn’t block them or tell them off. It
            shows what will change, then lets them decide.
          </Words>
          <div className="mt-16 grid gap-16 px-6 md:mt-24 md:grid-cols-2 md:gap-[8vw] md:px-[12vw]">
            <Screen file="withdraw" text="Take $200, and it tells you the goal will need about one more month." alt="The withdraw screen: taking $200 drops the emergency fund to 73%." />
            <Screen file="withdraw-error" text="Ask for too much, and it offers the right amount in one tap." alt="The withdraw screen: $2,600 is too much, with a button to withdraw $2,400 instead." />
          </div>
        </div>

        {/* The prototype */}
        <div className="bg-[#2457e6] py-28 text-white md:py-44">
          <Words onBlue title="Take the trip yourself.">
            The whole app is a clickable prototype, from the welcome screen to Paris.
          </Words>
          <div className="mt-10 px-6 md:mt-12 md:px-16">
            <a
              href={PROTOTYPE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white px-8 py-4 text-lg font-semibold text-[#2457e6] transition-colors hover:bg-[#e6eeff] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Open the prototype ↗
            </a>
          </div>
        </div>
      </div>

      {/* Next project, back in the site's own style */}
      <section className="border-t border-line px-6 py-20 md:px-16">
        <p className="font-mono text-sm uppercase tracking-widest text-foreground/60">Next project</p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-4 inline-block text-5xl font-bold tracking-tight transition-colors hover:text-accent md:text-8xl"
        >
          {next.title} →
        </Link>
      </section>

      <CaseEnding />
    </main>
  );
}

/* One step of the story: a big line and a few words */
function Words({
  title,
  children,
  small,
  onBlue,
}: {
  title: string;
  children?: React.ReactNode;
  small?: boolean;
  onBlue?: boolean;
}) {
  return (
    <div className="px-6 md:px-16">
      <h2
        className={`max-w-[15ch] text-balance text-[2.9rem] font-bold leading-[0.98] tracking-[-0.05em] ${small ? "md:text-6xl" : "md:text-[7vw]"}`}
      >
        {title}
      </h2>
      {children && (
        <p
        className={`mt-6 max-w-2xl text-lg leading-relaxed md:mt-8 md:text-2xl md:leading-snug ${onBlue ? "" : "text-[#42506a]"}`}
      >
        {children}
        </p>
      )}
    </div>
  );
}

function Wire({ file, name, alt }: { file: string; name: string; alt: string }) {
  return (
    <figure>
      <figcaption className="mb-3 text-lg font-bold tracking-tight md:text-2xl">{name}</figcaption>
      <Image src={`${DIR}/${file}.webp`} alt={alt} width={880} height={1330} sizes="(min-width: 768px) 20vw, 45vw" className="w-full border border-[#d7d7d7]" />
    </figure>
  );
}

function Screen({ file, text, alt }: { file: string; text: string; alt: string }) {
  return (
    <figure>
      <figcaption className="mb-7 text-2xl font-semibold leading-tight tracking-tight md:min-h-[7.5rem] md:text-3xl">{text}</figcaption>
      <Image
        src={`${DIR}/${file}.webp`}
        alt={alt}
        width={750}
        height={1624}
        sizes="(min-width: 768px) 34vw, 90vw"
        className="w-full rounded-[11%/5%] shadow-[0_30px_70px_-30px_rgba(15,23,42,0.5),0_0_0_1px_rgba(15,23,42,0.08)]"
      />
    </figure>
  );
}
