import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROMO_SLIDES } from "@/data/ambition";

/**
 * Irregular high-frequency organic torn-paper crack paths (0..1440 x 0..88).
 * Seamless full-bleed transition from #111111 canvas into the crimson zine collage.
 */
const TOP_MASK_PATH =
  "M0,0 L1440,0 L1440,36 L1412,42 L1388,31 L1360,46 L1334,37 L1305,28 L1278,44 L1254,39 L1226,25 L1198,38 L1174,47 L1145,33 L1118,41 L1090,26 L1066,35 L1042,48 L1012,32 L986,27 L958,43 L932,37 L904,22 L878,36 L852,45 L826,30 L798,39 L770,24 L742,35 L716,46 L688,29 L662,38 L634,25 L606,42 L580,34 L552,22 L526,39 L498,47 L470,31 L444,39 L416,24 L388,36 L362,48 L334,30 L308,37 L280,23 L254,41 L226,35 L198,21 L172,38 L144,46 L116,29 L88,37 L60,24 L32,40 L0,33 Z";

const TOP_PAPER_EDGE_PATH =
  "M0,33 L32,40 L60,24 L88,37 L116,29 L144,46 L172,38 L198,21 L226,35 L254,41 L280,23 L308,37 L334,30 L362,48 L388,36 L416,24 L444,39 L470,31 L498,47 L526,39 L552,22 L580,34 L606,42 L634,25 L662,38 L688,29 L716,46 L742,35 L770,24 L798,39 L826,30 L852,45 L878,36 L904,22 L932,37 L958,43 L986,27 L1012,32 L1042,48 L1066,35 L1090,26 L1118,41 L1145,33 L1174,47 L1198,38 L1226,25 L1254,39 L1278,44 L1305,28 L1334,37 L1360,46 L1388,31 L1412,42 L1440,36 L1440,48 L1410,55 L1386,42 L1358,58 L1331,49 L1303,39 L1275,56 L1250,50 L1224,36 L1195,49 L1170,59 L1142,44 L1115,53 L1088,38 L1063,46 L1038,60 L1010,44 L983,38 L955,55 L929,48 L901,34 L874,47 L849,57 L823,41 L795,51 L768,36 L739,47 L713,58 L685,41 L659,50 L631,36 L603,54 L577,45 L549,33 L523,51 L495,59 L467,43 L441,51 L413,36 L385,48 L359,60 L331,42 L305,49 L277,35 L251,53 L223,46 L195,33 L169,50 L141,58 L113,41 L85,49 L57,36 L29,52 L0,45 Z";

const TOP_INNER_FIBER_PATH =
  "M0,45 L29,52 L57,36 L85,49 L113,41 L141,58 L169,50 L195,33 L223,46 L251,53 L277,35 L305,49 L331,42 L359,60 L385,48 L413,36 L441,51 L467,43 L495,59 L523,51 L549,33 L577,45 L603,54 L631,36 L659,50 L685,41 L713,58 L739,47 L768,36 L795,51 L823,41 L849,57 L874,47 L901,34 L929,48 L955,55 L983,38 L1010,44 L1038,60 L1063,46 L1088,38 L1115,53 L1142,44 L1170,59 L1195,49 L1224,36 L1250,50 L1275,56 L1303,39 L1331,49 L1358,58 L1386,42 L1410,55 L1440,48 L1440,53 L1410,60 L1386,47 L1358,63 L1331,54 L1303,44 L1275,61 L1250,55 L1224,41 L1195,54 L1170,64 L1142,49 L1115,58 L1088,43 L1063,51 L1038,65 L1010,49 L983,43 L955,60 L929,53 L901,39 L874,52 L849,62 L823,46 L795,56 L768,41 L739,52 L713,63 L685,46 L659,55 L631,41 L603,59 L577,50 L549,38 L523,56 L495,64 L467,48 L441,56 L413,41 L385,53 L359,65 L331,47 L305,54 L277,40 L251,58 L223,51 L195,38 L169,55 L141,63 L113,46 L85,54 L57,41 L29,57 L0,50 Z";

const BOTTOM_MASK_PATH =
  "M0,88 L1440,88 L1440,52 L1408,44 L1380,58 L1352,41 L1324,53 L1296,62 L1268,45 L1240,54 L1212,64 L1184,48 L1156,56 L1128,42 L1100,57 L1072,49 L1044,63 L1016,46 L988,55 L960,41 L932,58 L904,49 L876,65 L848,47 L820,56 L792,43 L764,59 L736,51 L708,64 L680,45 L652,55 L624,42 L596,57 L568,48 L540,63 L512,46 L484,54 L456,41 L428,58 L400,49 L372,64 L344,47 L316,56 L288,43 L260,59 L232,50 L204,65 L176,46 L148,55 L120,42 L92,57 L64,48 L36,61 L0,51 Z";

const BOTTOM_PAPER_EDGE_PATH =
  "M0,51 L36,61 L64,48 L92,57 L120,42 L148,55 L176,46 L204,65 L232,50 L260,59 L288,43 L316,56 L344,47 L372,64 L400,49 L428,58 L456,41 L484,54 L512,46 L540,63 L568,48 L596,57 L624,42 L652,55 L680,45 L708,64 L736,51 L764,59 L792,43 L820,56 L848,47 L876,65 L904,49 L932,58 L960,41 L988,55 L1016,46 L1044,63 L1072,49 L1100,57 L1128,42 L1156,56 L1184,48 L1212,64 L1240,54 L1268,45 L1296,62 L1324,53 L1352,41 L1380,58 L1408,44 L1440,52 L1440,40 L1408,32 L1380,46 L1352,29 L1324,41 L1296,50 L1268,33 L1240,42 L1212,52 L1184,36 L1156,44 L1128,30 L1100,45 L1072,37 L1044,51 L1016,34 L988,43 L960,29 L932,46 L904,37 L876,53 L848,35 L820,44 L792,31 L764,47 L736,39 L708,52 L680,33 L652,43 L624,30 L596,45 L568,36 L540,51 L512,34 L484,42 L456,29 L428,46 L400,37 L372,52 L344,35 L316,44 L288,31 L260,47 L232,38 L204,53 L176,34 L148,43 L120,30 L92,45 L64,36 L36,49 L0,39 Z";

const BOTTOM_INNER_FIBER_PATH =
  "M0,39 L36,49 L64,36 L92,45 L120,30 L148,43 L176,34 L204,53 L232,38 L260,47 L288,31 L316,44 L344,35 L372,52 L400,37 L428,46 L456,29 L484,42 L512,34 L540,51 L568,36 L596,45 L624,30 L652,43 L680,33 L708,52 L736,39 L764,47 L792,31 L820,44 L848,35 L876,53 L904,37 L932,46 L960,29 L988,43 L1016,34 L1044,51 L1072,37 L1100,45 L1128,30 L1156,44 L1184,36 L1212,52 L1240,42 L1268,33 L1296,50 L1324,41 L1352,29 L1380,46 L1408,32 L1440,40 L1440,35 L1408,27 L1380,41 L1352,24 L1324,36 L1296,45 L1268,28 L1240,37 L1212,47 L1184,31 L1156,39 L1128,25 L1100,40 L1072,32 L1044,46 L1016,29 L988,38 L960,24 L932,41 L904,32 L876,48 L848,30 L820,39 L792,26 L764,42 L736,34 L708,47 L680,28 L652,38 L624,25 L596,40 L568,31 L540,46 L512,29 L484,37 L456,24 L428,41 L400,32 L372,47 L344,30 L316,39 L288,26 L260,42 L232,33 L204,48 L176,29 L148,38 L120,25 L92,40 L64,31 L36,44 L0,34 Z";

export function PromoBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const slide = PROMO_SLIDES[active] ?? PROMO_SLIDES[0];

  return (
    <section aria-label="Store promotions and skate drops" className="relative w-full py-6 sm:py-10">
      {/* Full-Bleed Edge-to-Edge Red Crack Tear (No Container Box, No Rounded Corners) */}
      <div className="relative w-full overflow-hidden bg-[#111111]">
        <div className="relative min-h-[300px] w-full overflow-hidden sm:min-h-[370px]">
          {/* Raw Distressed Crimson Collage Layers */}
          <img
            src="/images/hero-1.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full scale-105 object-cover opacity-55 contrast-125 grayscale"
          />
          <img
            src="/images/hero-2.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-25 mix-blend-overlay grayscale"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-multiply"
            style={{
              background:
                "radial-gradient(ellipse 75% 95% at 50% 50%, #e11d2e 0%, #990f1d 52%, #1b0407 100%)",
            }}
          />
          {/* Halftone + Gritty Zine Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
              backgroundSize: "6px 6px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(17,17,17,0.55) 0%, transparent 18%, transparent 82%, rgba(17,17,17,0.55) 100%)",
            }}
          />

          {/* Top Full-Bleed Organic Torn Paper Edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 88"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -top-px inset-x-0 z-10 h-12 w-full sm:h-[72px]"
          >
            <path d={TOP_INNER_FIBER_PATH} fill="rgba(0,0,0,0.42)" />
            <path d={TOP_PAPER_EDGE_PATH} fill="#f1f1ec" />
            <path d={TOP_MASK_PATH} fill="#111111" />
          </svg>

          {/* Bottom Full-Bleed Organic Torn Paper Edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 88"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-px inset-x-0 z-10 h-12 w-full sm:h-[72px]"
          >
            <path d={BOTTOM_INNER_FIBER_PATH} fill="rgba(0,0,0,0.42)" />
            <path d={BOTTOM_PAPER_EDGE_PATH} fill="#f1f1ec" />
            <path d={BOTTOM_MASK_PATH} fill="#111111" />
          </svg>

          {/* Centered Editorial Content Inside Full-Bleed Rip */}
          <div className="relative z-20 mx-auto flex min-h-[300px] max-w-[1160px] flex-col items-center justify-center px-5 py-20 text-center sm:min-h-[370px] sm:py-24">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-white/85 sm:text-[11px]">
              {slide.eyebrow}
            </p>

            <div className="mt-3 inline-flex items-center bg-[#f3f3ef] px-4 py-1.5 text-3xl font-bold uppercase tracking-[0.06em] text-[#111111] shadow-[0_14px_38px_rgba(0,0,0,0.55)] sm:px-7 sm:py-2 sm:text-5xl">
              {slide.headline}
            </div>

            <p className="mt-3.5 text-sm font-medium text-white sm:text-base">
              {slide.subline}
            </p>
            <p className="mt-1 max-w-lg text-xs text-white/80">{slide.note}</p>

            <a
              href={slide.ctaHref}
              className="mt-5 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/35 bg-black/55 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#f3f3ef] hover:text-[#111111]"
            >
              {slide.ctaLabel}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Carousel Indicator Dots */}
      <div
        className="mt-4 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Promo slides"
      >
        {PROMO_SLIDES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === idx}
            aria-label={`Slide ${idx + 1}: ${item.headline}`}
            onClick={() => setActive(idx)}
            className={`h-1.5 rounded-full transition-all ${
              active === idx
                ? "w-7 bg-[#f3f3ef]"
                : "w-1.5 bg-[#3f3f3b] hover:bg-[#6e6e68]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
