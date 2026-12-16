import { EyeOff, MapPin, ShoppingBag } from "lucide-react";
import { STORE_INFO } from "@/data/ambition";

const FOOTER_LINKS = [
  { label: "Deck Wall", href: "#deck-wall" },
  { label: "Products", href: "#products" },
  { label: "Culture & Founder", href: "#culture" },
  { label: "Visit Store", href: "#store" },
];

export function Footer() {
  return (
    <footer className="pb-12 pt-4">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 border border-[#262626] bg-[#141414] md:grid-cols-[200px_1fr_270px]">
          {/* Left Cell: Brand Monogram & Wordmark */}
          <div className="flex items-center justify-center border-b border-[#262626] px-6 py-5 md:border-b-0 md:border-r">
            <a href="#top" className="group flex flex-col items-center">
              <img
                src="/images/ambition-logo.png"
                alt={STORE_INFO.fullName}
                className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7c7c77]">
                Sk8 Shop · BPN
              </span>
            </a>
          </div>

          {/* Center Column: Links Top + Socials Bottom */}
          <div className="flex flex-col border-b border-[#262626] md:border-b-0 md:border-r">
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-b border-[#262626] px-6 py-4">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs text-[#9f9f99] transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 px-6 py-4">
              <a
                href="#store"
                aria-label="Kontak admin disamarkan"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2c28] bg-[#1a1a1a] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c8c8c2] transition-colors hover:border-[#4b4b45] hover:text-white"
              >
                <EyeOff className="size-3" />
                {STORE_INFO.whatsappDisplay}
              </a>
              <a
                href={STORE_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Shopee Ambition__Skateshop"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2c28] bg-[#1a1a1a] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c8c8c2] transition-colors hover:border-[#4b4b45] hover:text-white"
              >
                <ShoppingBag className="size-3" />
                Shopee
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps Ambition Skateshop Balikpapan"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2c28] bg-[#1a1a1a] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c8c8c2] transition-colors hover:border-[#4b4b45] hover:text-white"
              >
                <MapPin className="size-3" />
                Maps
              </a>
            </div>
          </div>

          {/* Right Column: Masked Contact Top + Copyright Bottom */}
          <div className="flex flex-col text-center md:text-right">
            <a
              href="#store"
              className="border-b border-[#262626] px-6 py-4 font-mono text-xs text-[#e6e6e0] transition-colors hover:text-white"
            >
              {STORE_INFO.contactEmail}
            </a>
            <div className="px-6 py-4 text-[11px] text-[#7c7c77]">
              © 2026 {STORE_INFO.fullName}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
