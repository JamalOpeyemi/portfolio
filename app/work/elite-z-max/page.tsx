import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../../data/projects";
import CaseEnding from "../../components/CaseEnding";
import LogoStage from "./LogoStage";
import { BeforeAfter, Promise as PromiseWords } from "./parts";

export const metadata: Metadata = {
  title: "Elite Z Max",
  description:
    "A building materials supplier in Lagos that people only found by referral. I gave it a promise, a brand, a website and an assistant.",
};

const DIR = "/work/elite-z-max";

const facts = [
  ["Client", "Building materials supplier, Ajah, Lagos"],
  ["Role", "Brand, website and AI assistant"],
  ["Tools", "Figma, Next.js, Sanity, Cloudflare, Claude"],
  ["Status", "Live"],
];

const wires = [
  { file: "wire-a", name: "A", note: "The promise first." },
  { file: "wire-b", name: "B", note: "The photo leads. Chosen." },
  { file: "wire-c", name: "C", note: "Straight to an order." },
];

const steps = [
  { file: "calculator", name: "It counts.", alt: "The calculator: 40 metres of wall, 3 metres high, needs about 1,260 blocks." },
  { file: "quote", name: "It lists.", alt: "The quote page: 1,300 hollow 9-inch blocks, delivered to Ajah, this week." },
  { file: "message", name: "It writes.", alt: "The finished WhatsApp message, ready to send, with the blocks, area, time and name." },
];

export default function EliteZMaxPage() {
  const index = projects.findIndex((p) => p.slug === "elite-z-max");
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <div className="theme-elitezmax">
        {/* Opening: the words stay above the truck, never on it */}
        <section className="relative flex min-h-[max(calc(100svh-3.5rem),min(200vw,44rem))] flex-col overflow-hidden bg-black px-6 pb-8 pt-8 md:min-h-[max(calc(100svh-4rem),52vw)] md:px-16 md:pb-10 md:pt-10">
          <Image
            src={`${DIR}/truck-phone.webp`}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 1px, 100vw"
            className="object-cover object-bottom md:hidden"
          />
          <div className="absolute inset-x-0 bottom-0 top-[calc(14vw+6.5rem)] hidden md:block">
            <Image
              src={`${DIR}/truck-wide.webp`}
              alt=""
              fill
              preload
              sizes="(min-width: 768px) 100vw, 1px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(#000,rgb(0_0_0/0))]" />
          </div>
          <Link
            href="/work"
            className="relative self-start font-mono text-xs uppercase tracking-widest text-foreground/75 transition-colors hover:text-foreground"
          >
            ← All work
          </Link>
          <div className="relative mt-6 flex flex-1 flex-col justify-between md:flex-none md:flex-row md:items-end md:gap-12">
            <h1 className="text-[13.6vw] font-bold uppercase leading-[0.86] tracking-tighter md:shrink-0 md:whitespace-nowrap md:text-[8vw]">
              Full loads.
              <br />
              <span className="text-accent">On time.</span>
            </h1>
            <p className="max-w-md text-lg leading-snug text-foreground/90 md:max-w-[26rem] md:pb-1 md:text-xl">
              Elite Z Max supplies builders in Lagos. I made its promise, its brand, its website and its
              assistant.
              <span className="mt-4 block font-mono text-xs uppercase tracking-widest text-foreground/70">
                Picture: design for the truck
              </span>
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:px-16 md:py-20">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-xs uppercase tracking-widest text-foreground/65">{label}</dt>
                <dd className="mt-2 text-base leading-snug md:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The start */}
        <div className="pb-28 pt-12 md:pb-44 md:pt-24">
          <Words label="The start" title={<>Known by referral. <Sand>Nowhere to look up.</Sand></>}>
            They have sold sand, granite, cement and blocks for almost 20 years, with no logo, no website and no
            business email. If nobody told you about them, you couldn’t find them.
          </Words>
        </div>

        {/* The promise */}
        <div className="overflow-hidden bg-[#d4b483] py-24 text-[#141413] md:py-36">
          <div className="px-6 md:px-16">
            <p className="font-mono text-sm uppercase tracking-widest">The promise</p>
            <h2 className="mb-14 mt-6 max-w-3xl text-2xl font-semibold leading-tight tracking-tight md:mb-20 md:text-5xl">
              They told me their customers worry about two things.
            </h2>
            <PromiseWords />
            <p className="mt-14 max-w-2xl text-lg leading-relaxed md:mt-20 md:text-2xl md:leading-snug">
              I looked at nine local suppliers online. None of the ones I found made a promise. So the
              answer to both worries became the whole brand.
            </p>
          </div>
        </div>

        {/* The logo */}
        <div className="pt-28 md:pt-44">
          <Words label="The logo" title={<>Fifteen logos. <Sand>Fifteen times no.</Sand></>}>
            None of them felt like a proper logo. So I stopped, studied what strong ones have in
            common, and found the problem: too many ideas in every mark.
          </Words>
          <LogoStage />
        </div>

        {/* The look */}
        <div>
          <div className="relative h-[100svh] min-h-[36rem] overflow-hidden">
            <Image src={`${DIR}/load-phone.webp`} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
            <Image src={`${DIR}/load-wide.webp`} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
            <div className="relative flex h-full flex-col justify-between pb-10 pt-28 md:pb-14 md:pt-32">
              <Words label="The look" title={<>The colours come from the load.</>} />
              <div className="space-y-6 px-6 text-4xl font-bold uppercase leading-none tracking-tighter md:px-16 md:text-7xl">
                <p>
                  Granite
                  <span className="mt-2 block font-mono text-xs font-normal tracking-widest md:text-sm">#2A2A28</span>
                </p>
                <p className="pt-[8svh] text-right">
                  Sand
                  <span className="mt-2 block font-mono text-xs font-normal tracking-widest md:text-sm">#D4B483</span>
                </p>
              </div>
            </div>
          </div>

          <div className="py-20 md:py-28">
            <p className="max-w-4xl px-6 text-lg leading-relaxed text-foreground/85 md:px-16 md:text-2xl md:leading-snug">
              Granite and sand are in almost every load. I also tried red earth and safety orange, but
              these two felt calm and solid. The cut in the Z became a stripe that runs through
              everything.
            </p>
          </div>

          {/* Edge to edge, so it reads as one wall and not a row of cards */}
          <div className="relative h-[92svh] md:h-[calc(100svh-4rem)]">
            <Image src={`${DIR}/sign-phone.webp`} alt="Design for the yard sign, lit from above on a block wall." fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
            <Image src={`${DIR}/sign-wide.webp`} alt="Design for the yard sign, lit from above on a block wall." fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
          </div>
          <div className="grid md:grid-cols-2">
            <Image src={`${DIR}/shirt.webp`} alt="Design for the work shirt, with the logo and a sand stripe." width={1000} height={1080} sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
            <Image src={`${DIR}/paper.webp`} alt="Design for the delivery note and business card, on granite." width={1500} height={1400} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <p className="px-6 pt-5 font-mono text-xs uppercase tracking-widest text-foreground/65 md:px-16">
            Designs, not yet painted or printed
          </p>
        </div>

        {/* The website */}
        <div className="pt-28 md:pt-44">
          <Words label="The website" title={<>Three ways first. <Sand>Then one more push.</Sand></>}>
            I explored every section three ways in grey, on a phone first, with a business reason
            beside each one. This is the first screen.
          </Words>
          <div
            role="region"
            aria-label="Three grey versions of the first screen"
            tabIndex={0}
            className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:mt-20 md:grid md:grid-cols-3 md:gap-10 md:px-16"
          >
            {wires.map((w) => (
              <figure key={w.file} className="w-[72vw] shrink-0 snap-center md:w-auto">
                <figcaption className="mb-4 flex items-baseline gap-4">
                  <span className={`text-5xl font-bold leading-none md:text-7xl ${w.name === "B" ? "text-accent" : ""}`}>{w.name}</span>
                  <span className="text-base text-foreground/80 md:text-lg">{w.note}</span>
                </figcaption>
                <Image
                  src={`${DIR}/${w.file}.webp`}
                  alt={`Grey wireframe ${w.name} of the first screen on a phone.`}
                  width={1170}
                  height={2532}
                  sizes="(min-width: 768px) 30vw, 72vw"
                  className="w-full"
                />
              </figure>
            ))}
          </div>
          <p className="mb-14 mt-20 max-w-3xl px-6 text-lg leading-relaxed text-foreground/85 md:mb-20 md:mt-32 md:px-16 md:text-2xl md:leading-snug">
            The first finished design worked, but it didn’t feel premium. I compared photos, icons and
            layouts, then let the promise fill the screen. Drag the line to compare.
          </p>
          <BeforeAfter />
          <p className="px-6 pt-5 font-mono text-xs uppercase tracking-widest text-foreground/65 md:px-16">
            Stock photo, until their own are taken
          </p>
        </div>

        {/* The quote */}
        <div className="mt-28 bg-[#d4b483] py-24 text-[#141413] md:mt-44 md:py-36">
          <Words onSand label="The quote" title={<>The order writes itself.</>}>
            Prices change often, so a price list would soon be wrong. Instead, the site works out how
            much you need and writes the WhatsApp message for you. No sign-up.
          </Words>
          <div className="mt-14 grid gap-16 px-6 md:mt-20 md:grid-cols-3 md:gap-10 md:px-16">
            {steps.map((s) => (
              <figure key={s.file}>
                <figcaption className="mb-4 text-3xl font-bold uppercase tracking-tighter md:text-4xl">{s.name}</figcaption>
                <Image src={`${DIR}/${s.file}.webp`} alt={s.alt} width={1170} height={1800} sizes="(min-width: 768px) 30vw, 100vw" className="w-full" />
              </figure>
            ))}
          </div>
        </div>

        {/* The assistant */}
        <div className="grid items-center gap-14 py-28 md:grid-cols-[1.35fr_1fr] md:gap-0 md:py-44">
          <div>
            <Words small label="The assistant" title={<>It can count. <Sand>It can’t make up a price.</Sand></>}>
              They answered every enquiry themselves. Now a chat helps people first. Fixed rules do every
              sum, and the AI never sees a price.
            </Words>
            <p className="mt-6 max-w-2xl px-6 text-lg leading-relaxed text-foreground/85 md:px-16 md:text-2xl md:leading-snug">
              I tested it by saying I was building a mansion, and it got stuck. So it was rebuilt to
              lead the conversation. In 148 made-up chats, 147 ended right.
            </p>
          </div>
          <div className="px-6 md:pl-0 md:pr-16">
            <Image
              src={`${DIR}/chat.webp`}
              alt="A real test chat. I am building a mansion. Walls. I do not know the sizes. The assistant replies: No problem. Let us do one room at a time."
              width={1170}
              height={2532}
              sizes="(min-width: 768px) 38vw, 100vw"
              className="mx-auto w-full max-w-[26rem]"
            />
          </div>
        </div>

        {/* How I worked */}
        <div className="border-t border-line py-28 md:py-44">
          <Words label="How I worked" title={<>I set the direction. <Sand>AI was my assistant.</Sand></>}>
            I worked with the client, set the design direction and made every decision. I used AI as an
            assistant, to research, explore options in Figma and write code to my direction.
          </Words>
          <div className="mt-10 px-6 md:mt-12 md:px-16">
            <a
              href="https://elitezmax.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent px-7 py-4 text-base font-semibold text-background transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Visit elitezmax.com.ng ↗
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

function Sand({ children }: { children: React.ReactNode }) {
  return <span className="text-accent">{children}</span>;
}

/* One step of the story: a label, a big line and a few words */
function Words({
  label,
  title,
  children,
  onSand,
  small,
}: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  onSand?: boolean;
  small?: boolean;
}) {
  return (
    <div className="px-6 md:px-16">
      <p className={`font-mono text-sm uppercase tracking-widest ${onSand ? "" : "text-foreground/65"}`}>{label}</p>
      <h2
        className={`mt-6 max-w-6xl text-[2.75rem] font-bold uppercase leading-[0.92] tracking-tighter md:mt-8 ${small ? "md:text-7xl" : "md:text-[7.2vw]"}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed md:mt-8 md:text-2xl md:leading-snug ${onSand ? "" : "text-foreground/85"}`}>
          {children}
        </p>
      )}
    </div>
  );
}
