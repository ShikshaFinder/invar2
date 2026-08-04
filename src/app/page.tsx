"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Canister({
  segment,
  note,
  lid,
  className,
}: {
  segment: string;
  note: string;
  lid: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-44 md:w-52 select-none drop-shadow-[0_24px_32px_rgba(34,48,43,0.18)]",
        className
      )}
    >
      <div
        className="h-7 md:h-8 rounded-t-[14px] border border-b-0 border-[#22302B]/15"
        style={{ backgroundColor: lid }}
      />
      <div className="h-2 bg-[#FCFBF7] border-x border-[#22302B]/15" />
      <div className="rounded-b-[18px] border border-t-0 border-[#22302B]/15 bg-[#FCFBF7] px-5 pt-5 pb-7 text-center">
        <p className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-4xl tracking-tight text-[#22302B]">
          invar
        </p>
        <div className="mx-auto my-3 h-px w-10 bg-[#22302B]/25" />
        <p className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[#22302B]/80 leading-relaxed">
          {segment}
        </p>
        <p className="mt-1 text-[9px] md:text-[10px] uppercase tracking-[0.14em] text-[#6F8A68]">
          Protein Powder
        </p>
        <p className="mt-4 text-[8px] md:text-[9px] tracking-wide text-[#22302B]/45 leading-relaxed">
          {note}
        </p>
      </div>
    </div>
  );
}

const segments = [
  {
    number: "01",
    title: "Cardiac Care",
    lead: "Protein support that respects the heart.",
    description:
      "Formulated to support heart health, our cardiac care range is built on heart-healthy ingredients with deliberately low sodium profiles, so patients can meet their protein needs without working against their treatment plan.",
    points: [
      "Heart-healthy ingredient profile",
      "Low sodium formulation",
      "Complete protein for cardiac patients",
    ],
    tint: "#F2E6E0",
    lid: "#D9B8A8",
    note: "Low sodium formulation",
    href: "/contact",
  },
  {
    number: "02",
    title: "Diabetic Management",
    lead: "Steady nutrition for steady glucose.",
    description:
      "Engineered with a low glycemic index and specialized fiber blends, this range helps manage blood sugar levels while still providing the essential amino acids the body needs every day.",
    points: [
      "Low glycemic index",
      "Specialized fiber blends",
      "Essential amino acids",
    ],
    tint: "#E7EDE1",
    lid: "#A9BF9B",
    note: "Low glycemic index",
    href: "/contact",
  },
  {
    number: "03",
    title: "Pregnancy & Maternal Health",
    lead: "Nourishment for mother and child.",
    description:
      "Designed to provide the vital protein and micronutrients necessary for both maternal wellbeing and healthy fetal development, through every trimester and beyond.",
    points: [
      "Vital protein for two",
      "Essential micronutrients",
      "Supports healthy fetal development",
    ],
    tint: "#F0E9DA",
    lid: "#D9C9A3",
    note: "Maternal micronutrients",
    href: "/contact",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-[#fbfaf8]">
        <div className="mx-auto grid min-h-[720px] w-full max-w-[1416px] items-center gap-14 px-6 py-20 sm:px-10 md:grid-cols-[1.08fr_0.92fr] md:gap-10 md:py-24 xl:px-0">
          <div className="max-w-[780px]">
            <motion.p
              className="text-[12px] uppercase tracking-[0.26em] text-[#405b67]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              Therapeutic nutrition, made in India
            </motion.p>
            <motion.h1
              className="mt-6 max-w-[780px] font-[family-name:var(--font-invar-serif)] text-[3.2rem] leading-[1.02] tracking-[-0.035em] text-[#0c102c] sm:text-[4.2rem] md:text-[4.65rem]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            >
              Innovating
              <br />
              nutritional support
              <br />
              for specialized health.
            </motion.h1>
            <motion.p
              className="mt-8 max-w-[740px] text-[16px] leading-[1.55] text-[#0c102c]/80 md:text-[18px]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
            >
              Invar Pharmaceutical develops high-quality, science-based
              nutritional products for people with specific medical
              conditions: from cardiac care and diabetic management to
              pregnancy and maternal health.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
            >
              <Link
                href="/#segments"
                className="rounded-full bg-[#cbdabf] px-8 py-4 text-[14px] font-medium text-[#0c102c] transition-colors hover:bg-[#b9ccaa]"
              >
                Explore products
              </Link>
              <Link
                href="/contact"
                className="text-[14px] text-[#0c102c]/85 underline decoration-[#0c102c]/35 underline-offset-4 transition-colors hover:text-[#0c102c]"
              >
                Talk to us
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="relative flex min-h-[360px] items-center justify-center md:min-h-[500px] md:justify-end"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
          >
            <div
              aria-hidden
              className="absolute right-[3%] top-[3%] aspect-square w-[86%] max-w-[510px] rounded-full bg-[#dce2d9]"
            />
            <div className="relative z-10 w-[86%] max-w-[500px] -translate-x-[2%] translate-y-[-3%] sm:w-[76%] md:translate-x-[-1%]">
              <div className="overflow-hidden shadow-[0_22px_40px_rgba(34,48,43,0.18)]">
                <Image
                  src="/images/invar-hero.png"
                  alt="White supplement bottle and capsules arranged with botanical ingredients"
                  width={1536}
                  height={1024}
                  priority
                  className="aspect-[4/3] h-auto w-full object-cover"
                  sizes="(max-width: 767px) 76vw, 38vw"
                />
              </div>
              <p className="mt-6 text-right font-[family-name:var(--font-invar-serif)] text-lg italic text-[#405b67] md:mr-[-4%]">
                formulated for real conditions
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Segment strip */}
      <section className="border-y border-[#0c102c]/10 bg-[#f1f0ec]">
        <div className="mx-auto flex max-w-[1416px] flex-wrap items-center justify-center gap-x-7 gap-y-2 px-6 py-6 sm:px-10 md:gap-x-10 md:py-7 xl:px-0">
          {segments.map((s, index) => (
            <span
              key={s.title}
              className="flex items-center gap-x-7 text-[12px] uppercase tracking-[0.2em] text-[#0c102c] md:gap-x-10 md:text-[13px]"
            >
              {index > 0 && <span aria-hidden>·</span>}
              {s.title}
            </span>
          ))}
        </div>
      </section>

      {/* Narrative */}
      <section id="ingredients" className="bg-[#FCFBF7]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-24 md:py-32 text-center">
          <Reveal>
            <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.6rem] leading-[1.15] tracking-tight text-[#22302B]">
              Precision nutrition, not one-size-fits-all.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-base md:text-lg leading-relaxed text-[#22302B]/70">
              Standard nutritional supplements often fall short for people
              managing chronic conditions or undergoing significant
              physiological changes. So we build each formulation around the
              condition it serves, starting with our flagship line of protein
              powders.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 font-[family-name:var(--font-invar-serif)] italic text-lg md:text-xl text-[#6F8A68]">
              Clinical rigor, made for everyday life.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product segments */}
      <section id="segments" className="bg-[#F7F4EC] scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-24 md:pt-28 pb-8">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.22em] text-[#6F8A68]">
              Our specialization
            </p>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.6rem] leading-[1.15] tracking-tight text-[#22302B]">
              Three conditions. Three formulations.
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-24 md:pb-28">
          {segments.map((segment, i) => (
            <Reveal key={segment.title}>
              <article
                className={cn(
                  "grid md:grid-cols-2 items-center gap-10 md:gap-16 py-14 md:py-20",
                  i > 0 && "border-t border-[#22302B]/10"
                )}
              >
                <div
                  className={cn(
                    "flex justify-center",
                    i % 2 === 1 && "md:order-2"
                  )}
                >
                  <div
                    className="relative flex h-72 w-72 md:h-80 md:w-80 items-center justify-center rounded-full"
                    style={{ backgroundColor: segment.tint }}
                  >
                    <Canister
                      segment={segment.title}
                      note={segment.note}
                      lid={segment.lid}
                      className="scale-90"
                    />
                  </div>
                </div>
                <div className={cn(i % 2 === 1 && "md:order-1")}>
                  <p className="font-[family-name:var(--font-invar-serif)] text-lg text-[#6F8A68]">
                    {segment.number}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-invar-serif)] text-2xl md:text-[2rem] leading-tight tracking-tight text-[#22302B]">
                    {segment.title}
                  </h3>
                  <p className="mt-3 font-[family-name:var(--font-invar-serif)] italic text-lg text-[#22302B]/60">
                    {segment.lead}
                  </p>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#22302B]/70">
                    {segment.description}
                  </p>
                  <ul className="mt-7 space-y-3">
                    {segment.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-baseline gap-3 text-sm text-[#22302B]/80"
                      >
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full"
                          style={{ backgroundColor: segment.lid }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="science" className="bg-[#22302B] text-[#F7F4EC] scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 md:py-32">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.22em] text-[#CBDABF]">
              Why we exist
            </p>
          </Reveal>
          <div className="mt-10 grid gap-16 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <Reveal delay={0.05}>
              <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.4rem] leading-[1.2] tracking-tight">
                To lead globally in therapeutic nutrition by empowering
                individuals with specialized health needs to live healthier
                lives.
              </h2>
              <p className="mt-5 text-[13px] uppercase tracking-[0.18em] text-[#F7F4EC]/50">
                Our vision
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="md:pt-16">
                <p className="font-[family-name:var(--font-invar-serif)] text-xl md:text-2xl leading-[1.4] text-[#F7F4EC]/90">
                  To improve healthcare outcomes by offering high-quality,
                  science-based nutritional products that cater to specific
                  medical conditions.
                </p>
                <p className="mt-5 text-[13px] uppercase tracking-[0.18em] text-[#F7F4EC]/50">
                  Our mission
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Directors */}
      <section className="bg-[#FCFBF7]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 md:py-28 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20 items-center">
          <Reveal>
            <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.4rem] leading-[1.15] tracking-tight text-[#22302B]">
              Led with scientific rigor and a passion for health.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] md:text-base leading-relaxed text-[#22302B]/70">
              Under the visionary leadership of our directors, Mr. Dhaval
              Dalwadi and Mr. Mahendra Patel, Invar Pharmaceutical combines
              scientific rigor with a passion for health to create products
              that make a tangible difference in people&apos;s lives.
            </p>
            <div className="mt-8 flex gap-12">
              <div>
                <p className="font-[family-name:var(--font-invar-serif)] text-xl text-[#22302B]">
                  Dhaval Dalwadi
                </p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-[#6F8A68]">
                  Director
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-invar-serif)] text-xl text-[#22302B]">
                  Mahendra Patel
                </p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-[#6F8A68]">
                  Director
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#E7EDE1]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-24 md:py-28 text-center">
          <Reveal>
            <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.6rem] leading-[1.15] tracking-tight text-[#22302B]">
              Nutrition that meets your condition.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-[#22302B]/70">
              Whether you are a healthcare professional, a distributor, or
              someone managing a specific health condition, we would love to
              hear from you.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link
              href="/contact"
              className="mt-9 inline-block rounded-full bg-[#22302B] px-9 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[#F7F4EC] transition-colors hover:bg-[#33453E]"
            >
              Get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
