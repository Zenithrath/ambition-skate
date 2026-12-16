import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import SkateDeckRail from "@/components/ui/skate-deck-rail";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PromoBanner } from "@/components/PromoBanner";
import { CatalogSection } from "@/components/CatalogSection";
import { CompanyProfileSection } from "@/components/CompanyProfileSection";
import { StockCtaBanner } from "@/components/StockCtaBanner";
import { Footer } from "@/components/Footer";
import { CartDrawer, type CartItem } from "@/components/CartDrawer";
import { RAIL_DECKS, formatIdr } from "@/data/ambition";

function DeckDetailAddButton({
  priceLabel,
  onAdd,
}: {
  priceLabel: string;
  onAdd: () => void;
}) {
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() => {
        onAdd();
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
      className="inline-flex items-center gap-2 rounded-full bg-[#f3f3ef] px-5 py-2.5 text-sm font-semibold text-[#111111] shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
    >
      {added ? (
        <>
          <Check className="size-4" />
          Masuk ke Bag
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" />
          Tambah ke Bag · {priceLabel}
        </>
      )}
    </button>
  );
}

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (incoming: Omit<CartItem, "quantity">) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === incoming.id);
      if (existing) {
        return prev.map((item) =>
          item.id === incoming.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSearchSubmit = () => {
    const el = document.getElementById("products");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-svh bg-[#111111] text-[#f3f3ef]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection />

        {/* Interactive 3D Hanging Deck Wall */}
        <div id="deck-wall" className="border-y border-[#242424] bg-[#111111] py-4">
          <div className="mx-auto max-w-[1280px]">
            <SkateDeckRail
              items={RAIL_DECKS}
              eyebrow="Ambition Deck Wall · Balikpapan Drop"
              heading="Geser raknya, angkat papannya, cek detail grafis & grip-nya."
              caption="Arahkan kursor atau geser deck di rel — klik papan untuk melihat mode 3D Graphic & Grip."
              autoplay
              labels={{
                graphic: "Graphic",
                grip: "Grip Tape",
                close: "Tutup",
                open: "Lihat 3D",
              }}
              detailAction={(deck) => {
                const match = RAIL_DECKS.find((d) => d.id === deck.id);
                const priceIdr = match?.priceIdr ?? 650000;
                return (
                  <DeckDetailAddButton
                    key={deck.id}
                    priceLabel={formatIdr(priceIdr)}
                    onAdd={() => {
                      addToCart({
                        id: deck.id,
                        name: deck.name,
                        priceIdr,
                        image: deck.image,
                        spec: deck.width ? `${deck.width} · ${deck.series ?? "Deck"}` : "Skate Deck",
                      });
                    }}
                  />
                );
              }}
              action={
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3f3ef] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] shadow-sm transition-transform hover:-translate-y-px"
                >
                  Shop All Gear
                </a>
              }
            />
          </div>
        </div>

        <PromoBanner />

        <CatalogSection
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery("")}
          onAddToCart={addToCart}
        />

        <CompanyProfileSection />

        <StockCtaBanner />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
