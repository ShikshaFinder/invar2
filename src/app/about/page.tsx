import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Invar Pharmaceutical Pvt Ltd",
  description:
    "Invar Pharmaceutical Pvt Ltd bridges the gap between clinical nutrition and everyday wellness, led by directors Dhaval Dalwadi and Mahendra Patel.",
};

const segments = [
  {
    title: "Cardiac Care",
    description:
      "Formulated to support heart health with heart-healthy ingredients and low sodium profiles.",
  },
  {
    title: "Diabetic Management",
    description:
      "Engineered with a low glycemic index and specialized fiber blends to help manage blood sugar levels while providing essential amino acids.",
  },
  {
    title: "Pregnancy & Maternal Health",
    description:
      "Designed to provide the vital protein and micronutrients necessary for both maternal wellbeing and healthy fetal development.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="bg-[#F7F4EC]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 md:pt-24 pb-20 md:pb-28">
          <p className="text-[12px] uppercase tracking-[0.22em] text-[#6F8A68]">
            About Invar Pharmaceutical
          </p>
          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-invar-serif)] text-4xl md:text-[3.2rem] leading-[1.1] tracking-tight text-[#22302B]">
            Bridging clinical nutrition and everyday wellness.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#22302B]/70">
            At Invar Pharmaceutical Pvt Ltd, we are dedicated to bridging the
            gap between clinical nutrition and everyday wellness. As a
            forward-thinking pharmaceutical company, we specialize in
            developing high-quality nutraceutical solutions designed to
            support patients with specific medical needs.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#22302B] text-[#F7F4EC]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 md:py-28 grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#CBDABF]">
              Our vision
            </p>
            <p className="mt-5 font-[family-name:var(--font-invar-serif)] text-2xl md:text-[1.8rem] leading-[1.3]">
              To lead globally in therapeutic nutrition by empowering
              individuals with specialized health needs to live healthier
              lives.
            </p>
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#CBDABF]">
              Our mission
            </p>
            <p className="mt-5 font-[family-name:var(--font-invar-serif)] text-2xl md:text-[1.8rem] leading-[1.3]">
              To improve healthcare outcomes by offering high-quality,
              science-based nutritional products that cater to specific
              medical conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Precision nutrition */}
      <section className="bg-[#FCFBF7]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 md:py-28">
          <h2 className="max-w-2xl font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.4rem] leading-[1.15] tracking-tight text-[#22302B]">
            Our specialization: precision nutrition.
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] md:text-base leading-relaxed text-[#22302B]/70">
            We recognize that standard nutritional supplements often fall
            short for individuals managing chronic conditions or undergoing
            significant physiological changes. That is why our flagship line
            of protein powders is scientifically formulated for three primary
            segments.
          </p>
          <div className="mt-14 space-y-0">
            {segments.map((segment, i) => (
              <div
                key={segment.title}
                className={
                  "grid gap-3 py-8 md:grid-cols-[0.4fr_1fr] md:gap-10" +
                  (i > 0 ? " border-t border-[#22302B]/10" : "")
                }
              >
                <h3 className="font-[family-name:var(--font-invar-serif)] text-xl md:text-2xl text-[#22302B]">
                  {segment.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#22302B]/70">
                  {segment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-[#F7F4EC]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 md:py-28 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20 items-center">
          <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.4rem] leading-[1.15] tracking-tight text-[#22302B]">
            Visionary leadership.
          </h2>
          <div>
            <p className="text-[15px] md:text-base leading-relaxed text-[#22302B]/70">
              Under the visionary leadership of our directors, Mr. Dhaval
              Dalwadi and Mr. Mahendra Patel, we combine scientific rigor with
              a passion for health to create products that make a tangible
              difference in people&apos;s lives.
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#E7EDE1]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-20 md:py-24 text-center">
          <h2 className="font-[family-name:var(--font-invar-serif)] text-3xl md:text-[2.4rem] leading-[1.15] tracking-tight text-[#22302B]">
            Let&apos;s talk about specialized nutrition.
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#22302B] px-9 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[#F7F4EC] transition-colors hover:bg-[#33453E]"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
