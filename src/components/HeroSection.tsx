import { ArrowDownRight } from "lucide-react";
import { STORE_INFO } from "@/data/ambition";

const SLIT_COUNT = 10;
const SVG_W = 1000;
const SVG_H = 510;
const SLIT_GAP = 14;
const SLIT_W = (SVG_W - SLIT_GAP * (SLIT_COUNT - 1)) / SLIT_COUNT;

export function HeroSection() {
  const slits = Array.from({ length: SLIT_COUNT }, (_, idx) => ({
    x: idx * (SLIT_W + SLIT_GAP),
    w: SLIT_W,
    rx: SLIT_W / 2,
  }));

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Eyebrow */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.24em] text-[#8f8f8a]">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#c81e2b]" />
            Support Your Local Skateshops
          </span>
          <span aria-hidden="true" className="text-[#3a3a37]">·</span>
          <span>Balikpapan, Kalimantan Timur</span>
        </div>

        {/* Pixel Display Headline */}
        <h1 className="font-pixel mx-auto max-w-4xl text-center text-[2.45rem] font-medium leading-[1.03] tracking-[-0.01em] text-[#f3f3ef] sm:text-[4.25rem] md:text-[5.25rem]">
          Push the Limits,
          <br />
          Skate Unstoppably
        </h1>

        {/* Signature 10-Deck Vertical Pill Slit Photo Window */}
        <div className="relative mx-auto mt-8 max-w-[980px] sm:mt-10">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="block h-auto w-full select-none drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            role="img"
            aria-label="Skateboarder mid-air grab in concrete bowl — Ambition Skateshop Balikpapan culture"
          >
            <defs>
              <clipPath id="ambition-deck-slits">
                {slits.map((slit, idx) => (
                  <rect
                    key={idx}
                    x={slit.x}
                    y={0}
                    width={slit.w}
                    height={SVG_H}
                    rx={slit.rx}
                    ry={slit.rx}
                  />
                ))}
              </clipPath>
              <linearGradient id="slit-vignette" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
                <stop offset="22%" stopColor="#000000" stopOpacity="0" />
                <stop offset="78%" stopColor="#000000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.34" />
              </linearGradient>
            </defs>

            {/* Dark deck slot backing so edges stay crisp before image paint */}
            {slits.map((slit, idx) => (
              <rect
                key={`bg-${idx}`}
                x={slit.x}
                y={0}
                width={slit.w}
                height={SVG_H}
                rx={slit.rx}
                ry={slit.rx}
                fill="#1a1a1a"
              />
            ))}

            {/* Continuous wide skate action photo sliced across 10 vertical deck capsules */}
            <g clipPath="url(#ambition-deck-slits)">
              <image
                href="/images/hero-1.jpg"
                x="0"
                y="0"
                width={SVG_W}
                height={SVG_H}
                preserveAspectRatio="xMidYMid slice"
              />
              <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="url(#slit-vignette)" />
            </g>

            {/* Subtle rim highlight on each deck aperture */}
            {slits.map((slit, idx) => (
              <rect
                key={`stroke-${idx}`}
                x={slit.x + 0.5}
                y={0.5}
                width={slit.w - 1}
                height={SVG_H - 1}
                rx={slit.rx}
                ry={slit.rx}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        {/* Culture Manifesto Copy */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-[#bdbdb6] sm:mt-12 sm:text-base sm:leading-[1.75]">
          We&apos;re more than just a skate shop—we&apos;re Balikpapan&apos;s skate movement.
          Didirikan oleh <span className="text-[#f3f3ef]">{STORE_INFO.founder}</span> (Timnas Skateboard
          Indonesia Asian Games 2018), <span className="text-[#f3f3ef]">Ambition Skateshop</span>{" "}
          menghadirkan deck lokal &amp; impor, spare parts original, serta apparel siap jalanan untuk
          skater pemula hingga pro.
        </p>

        {/* Minimal Action Row */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#deck-wall"
            className="inline-flex items-center gap-2 rounded-full bg-[#f3f3ef] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-transform hover:-translate-y-px"
          >
            Explore 3D Deck Wall
            <ArrowDownRight className="size-3.5" />
          </a>
          <a
            href="#store"
            className="inline-flex items-center gap-2 rounded-full border border-[#2d2d2a] bg-[#161616] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#d4d4ce] transition-colors hover:border-[#4b4b46] hover:text-white"
          >
            Jl. Marsma R. Iswahyudi No. 8–9
          </a>
        </div>
      </div>
    </section>
  );
}
