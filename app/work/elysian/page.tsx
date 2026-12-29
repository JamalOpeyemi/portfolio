import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../../data/projects";
import CaseEnding from "../../components/CaseEnding";
import PlanStage from "./PlanStage";
import Reeds from "./Reeds";
import ScentStage from "./ScentStage";
import { SlowPhoto, Soft } from "./Soft";
import TypeChoice from "./TypeChoice";

// Elysian's own brand fonts, used for the product-styled part of the page
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const dmsans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", display: "swap" });

export const metadata: Metadata = {
  title: "Elysian",
  description:
    "Elysian sold home fragrance through Instagram messages. A concept store, designed and built so buying feels easy.",
};

const DIR = "/work/elysian";
const STORE = "https://elysian-self.vercel.app/";

const facts = [
  ["Project", "Online store, concept"],
  ["Role", "UX/UI design and build"],
  ["Work", "Personas, sitemap, wireframes, design, code"],
  ["Tools", "Framer, Next.js, AI as an assistant"],
];

// Ama's path before the store, each step quieter than the last
const journey = [
  { step: "Sees Elysian on TikTok.", feels: "Excited", size: "text-[2.9rem] md:text-[6.6vw]" },
  { step: "Goes to Instagram for more.", feels: "Curious", size: "text-[2.35rem] md:text-[5vw]" },
  { step: "Looks for a website.", feels: "Hesitant", size: "text-[1.9rem] md:text-[3.7vw]" },
  { step: "Sends a message to ask.", feels: "Uncertain", size: "text-[1.5rem] md:text-[2.7vw]" },
  { step: "Hears nothing. Moves on.", feels: "Disappointed", size: "text-[1.2rem] md:text-[1.9vw]" },
];

export default function ElysianPage() {
  const index = projects.findIndex((p) => p.slug === "elysian");
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <div className={`theme-elysian ${playfair.variable} ${dmsans.variable}`}>
        {/* Opening: the store's own photo, filling the screen */}
        <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between gap-10 overflow-hidden bg-[#3a2712] px-6 pb-9 pt-8 text-[#f5f0e8] md:min-h-[calc(100svh-4rem)] md:px-16 md:pb-14 md:pt-10">
          <Image
            src={`${DIR}/open-phone.webp`}
            alt="A stone diffuser with a thread of smoke, in warm window light."
            fill
            preload
            sizes="(min-width: 768px) 1px, 100vw"
            className="object-cover object-[45%_50%] ely-settle md:hidden"
          />
          <Image
            src={`${DIR}/open.webp`}
            alt="A stone diffuser with a thread of smoke, in warm window light."
            fill
            preload
            sizes="(min-width: 768px) 100vw, 1px"
            className="hidden object-cover object-[70%_50%] ely-settle md:block"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_17_6/0.88),rgb(30_17_6/0.62)_38%,rgb(30_17_6/0.05)_66%,rgb(30_17_6/0.45))] md:bg-[linear-gradient(to_right,rgb(30_17_6/0.8),rgb(30_17_6/0.5)_45%,rgb(30_17_6/0)_72%)]" />
          <Link
            href="/work"
            className="relative self-start font-mono text-xs uppercase tracking-widest transition-opacity hover:opacity-75"
          >
            ← All work
          </Link>
          <div className="relative">
            <h1 className="max-w-[10ch] text-[14.4vw] leading-[0.98] md:text-[min(7.6vw,14.5svh)]">
              A beautiful scent, and nowhere to buy it.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-snug md:mt-8 md:max-w-lg md:text-2xl">
              Elysian sold home fragrance through Instagram messages. This is the store designed to
              replace them.
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:px-16 md:py-20">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-[#66584d]">{label}</dt>
                <dd className="mt-1 text-base font-medium leading-snug md:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* User personas */}
        <div className="pb-14 pt-12 md:pb-24 md:pt-24">
          <Words title="Two people, one closed door.">
            These personas were written from assumptions and what the founder knew of their
            customers, not from interviews.
          </Words>
        </div>
        <div className="md:grid md:grid-cols-2">
          <Persona
            name="Ama"
            who="28, young professional"
            wants="Finds brands on TikTok and Instagram. She is not buying a product, she is buying a feeling."
            stops="Stops when the only way to order is a message."
            className="bg-[#9a4a26] text-[#fbf6ee]"
          />
          <Persona
            name="Mrs. Bello"
            who="44, working professional"
            wants="Hears about things from people she knows. Takes pride in how her home smells when guests arrive."
            stops="Stops when there is no proper website."
            className="bg-[#edd9c8]"
          />
        </div>

        {/* User journey, before the store */}
        <div className="bg-[#2c1a0e] py-28 text-[#f5f0e8] md:py-44">
          <Words title="Where a sale goes quiet.">Ama’s journey, before the store.</Words>
          <ol className="mt-20 px-6 md:mt-32 md:px-16">
            {journey.map((j) => (
              <li key={j.step} className="mt-14 md:mt-20">
                <Soft>
                <p className="text-base text-[#e0a183] md:text-xl">{j.feels}</p>
                <p className={`mt-1 max-w-[15ch] font-serif leading-[1.05] md:max-w-none ${j.size}`}>{j.step}</p>
                </Soft>
              </li>
            ))}
          </ol>
        </div>

        {/* The question everything answers */}
        <div className="flex min-h-[80svh] items-center py-28 md:py-44">
          <Soft className="px-6 md:px-16">
            <h2 className="text-[3.1rem] leading-[1.04] md:max-w-[17ch] md:text-[7.4vw] md:leading-none">
              How might buying feel so easy that nobody leaves <em>halfway?</em>
            </h2>
          </Soft>
        </div>

        {/* Sitemap and user flow */}
        <div className="bg-[#efe5d8] py-28 md:py-32">
          <div className="md:grid md:grid-cols-[1fr_min(46vw,76svh)] md:items-center md:gap-10 md:pr-16">
            <div>
              <Words title="Five pages around Home.">
                The sitemap, kept small on purpose. The terracotta reeds are the way to buy.
              </Words>
              <p className="mt-14 hidden px-16 md:block">
                <Flow />
              </p>
            </div>
            <div className="mt-16 md:mt-0">
              <Reeds />
            </div>
          </div>
          <p className="mt-14 px-6 md:hidden">
            <Flow />
          </p>
        </div>

        {/* Wireframe to finished page */}
        <div className="pb-16 pt-28 md:pb-24 md:pt-44">
          <Words title="Planned in grey first.">
            The wireframe settled the order of the home page before any colour went in. Scroll, and
            it becomes the store.
          </Words>
        </div>
        <PlanStage />

        {/* First design */}
        <div className="pt-28 md:pt-44">
          <Words title="The first design sold candles. The real range had none.">
            It also sorted scents by mood. The founder already had three collections of their own,
            so the store follows those.
          </Words>
          <SlowPhoto className="mt-14 aspect-[3/2] md:mt-24">
            <Image
              src={`${DIR}/first-design.webp`}
              alt="The first home page design: a lit candle and a reed diffuser on a wooden table, under the words Set the mood."
              width={1200}
              height={800}
              sizes="100vw"
              className="w-full"
            />
          </SlowPhoto>
        </div>

        {/* One bottle, five scents */}
        <ScentStage />

        {/* Type */}
        <TypeChoice>
          <Words small title="A car is not a size.">
            The first product page listed the car diffuser under sizes. It read wrongly, so it
            became a type. Pick one and the photo changes with it.
          </Words>
        </TypeChoice>

        {/* Readable gold */}
        <div className="py-28 md:py-44">
          <Words title="Gold you can read.">
            The brand’s gold was lovely and too faint for words. It stayed for lines and surfaces,
            and a deeper gold took over the text.
          </Words>
          <div className="mt-16 grid gap-12 px-6 md:mt-24 md:grid-cols-2 md:gap-16 md:px-16">
            <Gold name="Before, 2.4 to 1" colour="#b89a6a" />
            <Gold name="After, 6 to 1" colour="#6f5628" />
          </div>
        </div>

        {/* Speed */}
        <div className="bg-[#edd9c8] py-28 md:py-44">
          <Words title="Warm, and still quick.">
            Designed in Framer, then built in Next.js with AI as an assistant. The direction and every
            decision stayed mine.
          </Words>
          <dl className="mt-16 grid gap-14 px-6 md:mt-24 md:grid-cols-2 md:gap-16 md:px-16">
            <Score value="97" page="Home page" />
            <Score value="96" page="Product page" />
          </dl>
          <p className="mt-12 px-6 text-lg md:px-16 md:text-2xl">
            Out of 100 on Google PageSpeed, tested as a phone.
          </p>
        </div>

        {/* The store */}
        <div className="bg-[#2c1a0e] py-28 text-[#f5f0e8] md:py-44">
          <Words title="Now, set the mood yourself.">
            The whole store is a clickable demo. The checkout takes no payment, and the photos and reviews
            are placeholders.
          </Words>
          <div className="mt-10 px-6 md:mt-12 md:px-16">
            <a
              href={STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-[4px] bg-[#f5f0e8] px-8 py-4 text-lg font-medium text-[#2c1a0e] transition-colors hover:bg-[#edd9c8] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#f5f0e8]"
            >
              Open the store ↗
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
function Words({ title, children, small }: { title: string; children?: React.ReactNode; small?: boolean }) {
  return (
    <Soft className="px-6 md:px-16">
      <h2
        className={`max-w-[15ch] text-balance text-[2.9rem] leading-[1.02] ${small ? "md:text-[5vw]" : "md:text-[6.4vw]"}`}
      >
        {title}
      </h2>
      {children && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed md:mt-8 md:text-2xl md:leading-snug">{children}</p>
      )}
    </Soft>
  );
}

function Persona({
  name,
  who,
  wants,
  stops,
  className,
}: {
  name: string;
  who: string;
  wants: string;
  stops: string;
  className: string;
}) {
  return (
    <div className={`flex min-h-[86svh] flex-col justify-between gap-16 px-6 py-12 md:px-16 md:py-16 ${className}`}>
      <Soft>
        <h3 className="whitespace-nowrap text-[19vw] leading-none md:text-[8.6vw]">{name}</h3>
        <p className="mt-4 text-lg md:text-2xl">{who}</p>
      </Soft>
      <Soft className="max-w-xl">
        <p className="text-lg leading-relaxed md:text-2xl md:leading-snug">{wants}</p>
        <p className="mt-8 font-serif text-[2rem] leading-[1.1] md:text-[2.9vw]">{stops}</p>
      </Soft>
    </div>
  );
}

function Flow() {
  return (
    <span className="block max-w-[19ch] font-serif text-[2.1rem] leading-[1.25] text-[#9a4a26] md:text-[2.7vw]">
      Shop → Product → Add to cart → Checkout → Order confirmed
    </span>
  );
}

function Gold({ name, colour }: { name: string; colour: string }) {
  return (
    <Soft>
      <p className="text-lg md:text-2xl">{name}</p>
      <p className="mt-3 font-serif text-[2.7rem] leading-[1.08] md:text-[4.6vw]" style={{ color: colour }}>
        Where your signature begins.
      </p>
    </Soft>
  );
}

function Score({ value, page }: { value: string; page: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-2 text-lg md:text-2xl">{page}</dt>
      <dd className="font-serif text-[58vw] leading-[0.8] tracking-[-0.05em] [font-variant-numeric:lining-nums] md:text-[31vw]">
        <Soft>{value}</Soft>
      </dd>
    </div>
  );
}
