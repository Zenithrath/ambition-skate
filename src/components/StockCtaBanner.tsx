import { ArrowUpRight } from "lucide-react";
import { STORE_INFO } from "@/data/ambition";

export function StockCtaBanner() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border border-[#262626] bg-[#151515] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 70% at 50% 0%, rgba(255,255,255,0.06), transparent 72%)",
            }}
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 360 160"
            fill="none"
            className="pointer-events-none absolute bottom-0 left-0 h-28 w-64 text-white/15 sm:h-40 sm:w-96"
          >
            <path
              d="M0 142 C46 130, 82 148, 128 134 C172 120, 214 146, 268 136 C308 128, 336 142, 360 138"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="88" cy="48" r="10" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M84 58 L74 84 L56 102 M86 64 L106 76 L120 68 M74 84 L96 96 L92 114"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M36 105 C44 102, 52 103, 114 114 C122 116, 126 113, 130 109"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="58" cy="112" r="4" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="104" cy="119" r="4" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-pixel text-3xl font-medium leading-[1.08] text-[#f3f3ef] sm:text-5xl">
              Thousands Of Parts,
              <br />
              All In Stock Here
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-[#94948e] sm:text-sm">
              Explore papan lokal &amp; impor, trucks, wheels, bearings, pivot cups, sepatu, hingga
              paket fullset siap kirim dari Balikpapan ke seluruh Indonesia.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#products"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#f3f3ef] px-6 py-2.5 text-xs font-semibold text-[#111111] shadow-sm transition-transform hover:-translate-y-px"
              >
                Explore Catalog
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={STORE_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#2e2e2a] bg-[#1a1a1a] px-5 py-2.5 text-xs font-medium text-[#d4d4ce] transition-colors hover:border-[#4b4b45] hover:text-white"
              >
                Shopee Store
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
