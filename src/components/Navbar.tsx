import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "Deck Wall", href: "#deck-wall" },
  { label: "Products", href: "#products" },
  { label: "Culture", href: "#culture" },
  { label: "Store", href: "#store" },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#111111]/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1160px] px-4 pt-4 sm:px-6">
        <div className="grid grid-cols-[1fr_auto] border border-[#262626] bg-[#141414] md:grid-cols-[auto_1fr_auto]">
          {/* Brand Cell */}
          <a
            href="#top"
            className="flex items-center gap-3 border-r border-[#262626] px-4 py-3 transition-colors hover:bg-[#1a1a1a] sm:px-6"
          >
            <img
              src="/images/ambition-mark.png"
              alt="Ambition Skate monogram"
              className="size-8 shrink-0 object-contain sm:size-9"
            />
            <span className="flex flex-col justify-center leading-tight">
              <span className="text-base font-bold tracking-[0.06em] text-[#f3f3ef] uppercase sm:text-lg">
                Ambition
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#8f8f8a]">
                Sk8 · Balikpapan
              </span>
            </span>
          </a>

          {/* Middle Split Rows on Desktop; Full-Width Bottom Search Row on Mobile */}
          <div className="order-3 col-span-2 flex min-w-0 flex-col border-t border-[#262626] md:order-2 md:col-span-1 md:border-t-0">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center justify-center gap-8 border-b border-[#262626] px-6 py-2.5 md:flex"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium tracking-wide text-[#c8c8c2] transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                onSearchSubmit();
              }}
              className="flex flex-1 items-center gap-2 px-4 py-2.5 sm:px-5"
            >
              <input
                id="catalog-search"
                name="q"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search Product (deck, trucks, votive, puppets...)"
                aria-label="Search Product"
                className="w-full min-w-0 bg-transparent text-xs text-[#f3f3ef] placeholder:text-[#6f6f6a] focus:outline-none sm:text-[13px]"
              />
              <button
                type="submit"
                aria-label="Search catalog"
                className="shrink-0 text-[#8f8f8a] transition-colors hover:text-white"
              >
                <Search className="size-4" />
              </button>
            </form>
          </div>

          {/* Right Action Cell: Cart + Menu */}
          <div className="order-2 flex items-stretch md:order-3 md:border-l md:border-[#262626]">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart (${cartCount} items)`}
              className="relative flex items-center justify-center gap-2 px-4 py-3 text-[#d4d4ce] transition-colors hover:bg-[#1b1b1b] hover:text-white sm:px-6"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden font-mono text-[11px] uppercase tracking-wider sm:inline">
                Bag
              </span>
              {cartCount > 0 && (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#c81e2b] px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex items-center justify-center border-l border-[#262626] px-4 text-[#d4d4ce] transition-colors hover:bg-[#1b1b1b] hover:text-white md:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-2 border-x border-b border-[#262626] bg-[#141414] md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-r border-[#262626] px-4 py-3 text-center text-xs font-medium tracking-wide text-[#d4d4ce] transition-colors hover:bg-[#1c1c1c] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
