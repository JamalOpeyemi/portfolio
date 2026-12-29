import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Geist } from "next/font/google";
import { projects } from "../../data/projects";
import CaseEnding from "../../components/CaseEnding";
import { Board, ColourBands, NameCollapse, Openings } from "./parts";
import XWalk from "./x/XWalk";

// ALLXPR's own typeface, loaded on this page only and used only for its name
const geist = Geist({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "All Experience",
  description:
    "ALLXPR is my design agency. This is how its name, look and website were made, from an idea with no name to a live site.",
};

const DIR = "/work/all-experience";
const SITE = "https://allexperience.com.ng";

const facts = [
  ["Role", "Founder, brand and website designer"],
  ["Made", "Name, logo, design system, website"],
  ["Tools", "Figma, Astro, TypeScript, Claude"],
  ["Year", "2026"],
  ["Status", "Live"],
];

const layouts = [
  { file: "layout-a", name: "Cinematic", note: "One idea per screen. Chosen." },
  { file: "layout-b", name: "Editorial", note: "Uneven columns, like a magazine." },
  { file: "layout-c", name: "Modular grid", note: "Neat tiles, a lot at once." },
];

const screens = [
  { file: "work-phone", name: "Work", alt: "The Work page on a phone, with Elite Z Max first." },
  { file: "services-phone", name: "Services", alt: "The Services page on a phone: Brand it. Build it. Automate it." },
  { file: "start-phone", name: "Start a project", alt: "The first step of the project form on a phone: What do you need?" },
];

export default function AllExperiencePage() {
  const index = projects.findIndex((p) => p.slug === "all-experience");
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <div className="theme-allxpr">
        {/* Opening */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[68svh] md:inset-y-0 md:left-[28%] md:h-auto">
            <Image
              src={`${DIR}/x-phone.webp`}
              alt=""
              fill
              preload
              sizes="(min-width: 768px) 1px, 100vw"
              className="object-cover object-top md:hidden"
            />
            <Image
              src={`${DIR}/x-wide.webp`}
              alt=""
              fill
              preload
              sizes="(min-width: 768px) 72vw, 1px"
              className="hidden object-cover object-[64%_50%] md:block"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
            <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-background to-transparent md:block" />
          </div>
          <div className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between px-6 pb-10 pt-8 md:min-h-[calc(100svh-4rem)] md:px-16 md:pb-14 md:pt-12">
            <Link
              href="/work"
              className="self-start font-mono text-xs uppercase tracking-widest text-foreground/70 transition-colors hover:text-foreground"
            >
              ← All work
            </Link>
            <div>
              <h1 className="max-w-5xl text-[13vw] font-medium uppercase leading-[0.92] tracking-tighter md:text-[8vw]">
                I was my{" "}
                <br className="hidden md:block" />
                own{" "}
                <span className="font-serif font-normal normal-case italic text-accent">client.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-foreground/80 md:text-2xl">
                ALLXPR is my design agency. You say it “All Experience”. This is how its name, look
                and website were made.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 md:px-16 md:pb-28">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-xs uppercase tracking-widest text-foreground/60">{label}</dt>
                <dd className="mt-2 text-base leading-snug md:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The start */}
        <Words label="The start" title={<>An idea. <Soft>No name.</Soft></>}>
          On 11 December I wanted an agency for the things I already do: design, branding, websites
          and apps, with AI built in. It had no name, no logo and no pages. Three days later I knew how it
          should feel: very premium, like something from the future.
        </Words>

        {/* The name */}
        <div className="pt-20 md:pt-32">
          <Words label="The name" title={<>The name lost its <Soft>letters.</Soft></>}>
            I started with Almighty Experience, then cut it to All Experience. Then I took out every
            letter it could live without. You still say the whole name.
          </Words>
          <NameCollapse font={geist.className} />
          <Board
            src="board-names.webp"
            width={1720}
            height={720}
            alt="Eight ways to write ALLXPR, from solid capitals to a single X. Number six, thin letters set wide apart, led to the logo."
          />
        </div>

        {/* The colour */}
        <div className="pt-28 md:pt-44">
          <Words label="The colour" title={<>I picked blue. Then I let it <Soft>go.</Soft></>}>
            The moodboard had three colours to choose from. I leaned towards blue, but asked
            to see more. The answer was no colour at all. Just light.
          </Words>
          <div className="mt-14 md:mt-20">
            <ColourBands />
          </div>
          <div className="mt-16 md:mt-24">
            <Board
              src="board-accents.webp"
              width={1720}
              height={740}
              alt="Round two: eight colours tried on the same small design. Platinum is marked as chosen."
            />
          </div>
        </div>

        {/* The logo */}
        <div className="pt-28 md:pt-44">
          <Words label="The logo" title={<>An X that holds <Soft>light.</Soft></>}>
            I chose the thin, wide letters, then had them redrawn until every gap looked even. The X
            opens in the middle, and a point of light sits in the gap. That X became the whole website.
          </Words>
          <div className="mt-14 md:mt-20">
            <Board
              src="board-logo.webp"
              width={1720}
              height={760}
              alt="The logo as a rough sketch beside the refined version, and the X tested from 96 pixels down to 16, on dark and on light."
            />
          </div>
        </div>

        {/* The map */}
        <div className="pt-28 md:pt-44">
          <Words label="The map" title={<>Six pages, one <Soft>goal.</Soft></>}>
            Before any screen, I planned the pages and the routes between them. A founder in a hurry
            and a shop owner with questions both end up in the same place: Start a project.
          </Words>
          <div className="mt-14 md:mt-20">
            <Board
              src="board-map.webp"
              width={1720}
              height={800}
              alt="The site map. Home leads to Work, Services, About and Start a project. Journal and separate service pages are marked for later."
            />
          </div>
        </div>

        {/* The layouts */}
        <div className="pt-28 md:pt-44">
          <Words label="The layout" title={<>One page, three <Soft>ways.</Soft></>}>
            I had Home drawn three ways in plain grey, on a phone first. I chose Cinematic: one idea per
            screen.
          </Words>
          <div className="mt-14 grid gap-12 px-6 md:mt-20 md:grid-cols-3 md:gap-8 md:px-16">
            {layouts.map((l) => (
              <figure key={l.file}>
                <figcaption className="mb-4">
                  <span className="block text-2xl font-medium tracking-tight md:text-3xl">{l.name}</span>
                  <span className="mt-1 block text-foreground/70">{l.note}</span>
                </figcaption>
                <Image
                  src={`${DIR}/${l.file}.webp`}
                  alt={`Top of the ${l.name} wireframe for Home, on a phone.`}
                  width={780}
                  height={1220}
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="w-full"
                />
              </figure>
            ))}
          </div>
        </div>

        {/* The big moment */}
        <div className="pt-28 md:pt-44">
          <Words label="From grey to finished" title={<>Grey first. <Soft>Light later.</Soft></>}>
            Every page was planned in grey before it had a look. This is the real wireframe of Home.
            Watch the empty box.
          </Words>
          <div className="mt-14 md:mt-20">
            <XWalk />
          </div>
        </div>

        {/* The system */}
        <div className="pt-28 md:pt-44">
          <Words label="The system" title={<>Decide once. Use it <Soft>everywhere.</Soft></>}>
            Colours, type, spacing and buttons were settled in one place before the pages were
            designed. When something is pointed at, its light turns up.
          </Words>
          <div className="mt-14 md:mt-20">
            <Board
              src="board-system.webp"
              width={1720}
              height={790}
              alt="Buttons, links and menu items from the design system, each shown at rest, pointed at, focused, disabled and selected."
            />
          </div>
        </div>

        {/* The motion */}
        <div className="pt-28 md:pt-44">
          <Words label="The motion" title={<>Only the light <Soft>moves.</Soft></>}>
            The movement was drawn before it was built. One rule kept it calm: things don’t fly in,
            bounce or spin. Something is dark, then the light reaches it.
          </Words>
          <div className="mt-14 md:mt-20">
            <Board
              src="board-motion.webp"
              width={1720}
              height={970}
              alt="Storyboard for the opening in five steps: the X is dark, a point of light appears, the arms catch it, full light and the headline, then everything is ready."
            />
          </div>
        </div>

        {/* The redo */}
        <div className="pt-28 md:pt-44">
          <Words label="The redo" title={<>Good idea. Not premium <Soft>enough.</Soft></>}>
            On 22 December the first version was built. I still liked the idea, but the movement
            didn’t feel premium enough. So the X was rebuilt in real 3D. Now you start inside it.
          </Words>
          <div className="px-6 md:px-16">
            <Openings />
          </div>
        </div>

        {/* The finished site */}
        <div className="pt-28 md:pt-44">
          <Words label="The finished site" title={<>Experience is the <Soft>product.</Soft></>} />
          <figure className="mt-14 px-6 md:mt-20 md:px-16">
            <figcaption className="mb-4 text-2xl font-medium tracking-tight md:text-3xl">Home</figcaption>
            <Image
              src={`${DIR}/home-wide.webp`}
              alt="The ALLXPR home page on a computer: the lit X above the words Experience is the product."
              width={2400}
              height={1500}
              sizes="100vw"
              className="w-full border border-line"
            />
          </figure>
          <div className="mt-16 grid gap-16 px-6 md:mt-24 md:grid-cols-3 md:gap-8 md:px-16">
            {screens.map((s) => (
              <figure key={s.file}>
                <figcaption className="mb-4 text-2xl font-medium tracking-tight md:text-3xl">{s.name}</figcaption>
                <Image
                  src={`${DIR}/${s.file}.webp`}
                  alt={s.alt}
                  width={1170}
                  height={2532}
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="w-full border border-line"
                />
              </figure>
            ))}
          </div>
        </div>

        {/* AI */}
        <div className="pt-28 md:pt-44">
          <Words label="Where AI helped" title={<>I made the decisions. AI helped me <Soft>build them.</Soft></>}>
            I set the direction, chose the name, the logo and the look, and sent back what wasn’t good
            enough. Claude, an AI assistant, drew options in Figma and wrote the code to my direction.
          </Words>
        </div>

        {/* Where it stands */}
        <div className="py-28 md:py-44">
          <Words label="Where it stands" title={<>It is live. It is also <Soft>new.</Soft></>}>
            The site got its own address on 29 December. I have no results to share yet, and I would
            rather say that than invent some. Next, I want to watch real visitors use it and fix what
            slows them down.
          </Words>
          <div className="mt-10 px-6 md:px-16">
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-accent px-7 py-4 text-base font-semibold text-background transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Visit allexperience.com.ng ↗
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

function Soft({ children }: { children: React.ReactNode }) {
  return <span className="font-serif font-normal normal-case italic text-accent">{children}</span>;
}

/* One step of the story: a label, a big line and a few words */
function Words({
  label,
  title,
  children,
}: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="px-6 md:px-16">
      <p className="font-mono text-sm uppercase tracking-widest text-foreground/60">{label}</p>
      <h2 className="mt-6 max-w-6xl text-[2.75rem] font-medium uppercase leading-[0.95] tracking-tighter md:mt-8 md:text-8xl">
        {title}
      </h2>
      {children && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 md:mt-8 md:text-2xl md:leading-snug">
          {children}
        </p>
      )}
    </div>
  );
}
