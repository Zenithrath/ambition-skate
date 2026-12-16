import { useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  STORE_INFO,
  formatIdr,
  type CatalogProduct,
  type ProductCategory,
} from "@/data/ambition";

const CATEGORIES: ProductCategory[] = ["All", "Decks", "Trucks", "Wheels", "Apparel", "Fullset"];

interface CatalogSectionProps {
  searchQuery: string;
  onClearSearch: () => void;
  onAddToCart: (item: {
    id: string;
    name: string;
    priceIdr: number;
    image: string;
    spec: string;
  }) => void;
}

function ProductCard({
  product,
  onAdd,
}: {
  product: CatalogProduct;
  onAdd: () => void;
}) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#242424] bg-[#161616] transition-[border-color,box-shadow] duration-200 hover:border-[#3c3c38] hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-[#121212]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={
            product.imageMode === "contain-deck"
              ? "size-full object-contain p-4 transition-transform duration-500 group-hover:scale-105 sm:p-6"
              : "size-full object-cover transition-transform duration-500 group-hover:scale-105"
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60" />

        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full border border-white/15 bg-[#111111]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#f3f3ef] backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`absolute bottom-2 right-2 inline-flex min-h-9 min-w-9 items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all sm:bottom-3 sm:right-3 sm:min-h-8 sm:px-3 ${
            justAdded
              ? "bg-[#c81e2b] text-white"
              : "bg-[#f3f3ef] text-[#111111] opacity-95 hover:scale-105"
          }`}
        >
          {justAdded ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
          <span className="hidden sm:inline">{justAdded ? "Added" : "Add"}</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
        <div>
          <p className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-[#7c7c77] sm:text-[10px]">
            {product.brand} · {product.category}
          </p>
          <h3 className="mt-1 line-clamp-2 text-xs font-medium leading-snug text-[#f3f3ef] sm:mt-1.5 sm:text-sm">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[11px] text-[#8f8f8a] sm:text-xs">{product.spec}</p>
        </div>

        <p className="mt-2.5 font-mono text-xs font-semibold text-[#e6e6e0] sm:mt-3">
          {formatIdr(product.priceIdr)}
        </p>
      </div>
    </article>
  );
}

export function CatalogSection({
  searchQuery,
  onClearSearch,
  onAddToCart,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [expanded, setExpanded] = useState(false);

  const normalized = searchQuery.trim().toLowerCase();
  const isFiltering = category !== "All" || normalized.length > 0;

  const filtered = CATALOG_PRODUCTS.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch =
      normalized.length === 0 ||
      item.name.toLowerCase().includes(normalized) ||
      item.brand.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.spec.toLowerCase().includes(normalized);
    return matchesCategory && matchesSearch;
  });

  const editorialTopTwo = CATALOG_PRODUCTS.filter((p) => p.featured).slice(0, 2);
  const editorialBottom = expanded
    ? CATALOG_PRODUCTS.slice(2)
    : CATALOG_PRODUCTS.filter((p) => p.featured).slice(2, 6);

  return (
    <section id="products" className="py-10 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Eyebrow + Mobile-Friendly Category Filter Row */}
        <div className="flex flex-col gap-3 border-b border-[#242424] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-[#a5a59f]">
            <span aria-hidden="true">↳</span>
            <span>Our Best Seller &amp; Catalog</span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter product category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`min-h-8 rounded-full border px-3 py-1 text-xs transition-colors ${
                  category === cat
                    ? "border-[#f3f3ef] bg-[#f3f3ef] font-medium text-[#111111]"
                    : "border-[#2a2a27] bg-[#161616] text-[#9b9b95] hover:border-[#44443f] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered View: Always 2 cols on mobile, 3 on tablet, 4 on desktop */}
        {isFiltering ? (
          <div className="mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9b9b95]">
              <p>
                Menampilkan <span className="font-mono text-[#f3f3ef]">{filtered.length}</span>{" "}
                produk
                {normalized ? (
                  <>
                    {" "}
                    untuk <span className="text-[#f3f3ef]">&ldquo;{searchQuery}&rdquo;</span>
                  </>
                ) : null}
                {category !== "All" ? (
                  <>
                    {" "}
                    di kategori <span className="text-[#f3f3ef]">{category}</span>
                  </>
                ) : null}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  onClearSearch();
                }}
                className="underline underline-offset-4 hover:text-white"
              >
                Reset filter
              </button>
            </div>

            {filtered.length === 0 ? (
              <div
                role="status"
                className="rounded-lg border border-[#242424] bg-[#161616] px-6 py-12 text-center"
              >
                <p className="text-sm text-[#d4d4ce]">
                  Produk tidak ditemukan di katalog cepat ini.
                </p>
                <p className="mt-1 text-xs text-[#8f8f8a]">
                  Cek stok terbaru langsung di toko fisik Balikpapan Selatan atau etalase Shopee kami.
                </p>
                <a
                  href={STORE_INFO.shopeeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f3f3ef] px-4 py-2 text-xs font-semibold text-[#111111]"
                >
                  Cek di Shopee
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={() =>
                      onAddToCart({
                        id: product.id,
                        name: product.name,
                        priceIdr: product.priceIdr,
                        image: product.image,
                        spec: product.spec,
                      })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Default Editorial Layout: Mobile 2-col compact, Tablet 3-col, Desktop 4-col asymmetric */
          <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            {/* Row 1: Editorial Intro + 2 Featured Cards (always 2 cards side-by-side on mobile!) */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <div className="col-span-2 flex flex-col justify-between pb-2 lg:pb-0 lg:pr-4">
                <div>
                  <h2 className="max-w-md text-xl font-medium leading-[1.25] tracking-tight text-[#f3f3ef] sm:text-2xl lg:text-3xl">
                    Shop our best-selling gear—pro decks, smooth wheels, Independent trucks, and
                    street-ready apparel, all skater-approved at Ambition Balikpapan.
                  </h2>
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-[#8f8f8a] sm:mt-4 sm:text-sm">
                    Mulai dari papan lokal hingga impor (Puppets, Motion, Zealot), Votive &amp;
                    Mounke wheels, sampai paket fullset siap gowes untuk spot beton Kalimantan Timur.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                  {STORE_INFO.stockedBrands.slice(0, 5).map((brand) => (
                    <span
                      key={brand}
                      className="rounded border border-[#242424] bg-[#161616] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9b9b95]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              {editorialTopTwo.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() =>
                    onAddToCart({
                      id: product.id,
                      name: product.name,
                      priceIdr: product.priceIdr,
                      image: product.image,
                      spec: product.spec,
                    })
                  }
                />
              ))}
            </div>

            {/* Row 2: 2 cols on mobile, 3 on tablet, 4 on desktop */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {editorialBottom.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() =>
                    onAddToCart({
                      id: product.id,
                      name: product.name,
                      priceIdr: product.priceIdr,
                      image: product.image,
                      spec: product.spec,
                    })
                  }
                />
              ))}
            </div>

            {/* Full-Width "See All Product ↗" Bar */}
            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-[1fr_auto] sm:gap-3">
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#141414] px-5 py-2.5 text-xs font-medium tracking-wide text-[#d4d4ce] transition-colors hover:border-[#3e3e39] hover:bg-[#1a1a1a] hover:text-white"
              >
                <span>{expanded ? "Show Featured Only" : "See All Product"}</span>
                <ArrowUpRight className="size-3.5" />
              </button>

              <a
                href={STORE_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#181818] px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#d4d4ce] transition-colors hover:border-[#c81e2b] hover:text-white"
              >
                Shopee: {STORE_INFO.shopeeHandle}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
