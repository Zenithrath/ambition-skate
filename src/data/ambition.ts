import type { SkateDeck } from "@/components/ui/skate-deck-rail";

export interface RailDeckItem extends SkateDeck {
  priceIdr: number;
  brand: string;
}

export type ProductCategory = "All" | "Decks" | "Trucks" | "Wheels" | "Apparel" | "Fullset";

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, "All">;
  priceIdr: number;
  image: string;
  imageMode?: "cover" | "contain-deck";
  spec: string;
  featured?: boolean;
  badge?: string;
}

export interface PromoSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  note: string;
  ctaLabel: string;
  ctaHref: string;
}

export const STORE_INFO = {
  brandName: "Ambition",
  fullName: "Ambition Skateshop Balikpapan",
  altName: "Ambition Sk8 Shop",
  founder: "Ahlan Rachmat Karim",
  founderCredential: "Atlet Timnas Skateboard Indonesia · Asian Games 2018",
  addressLine1: "Jl. Marsma R. Iswahyudi RT. 01 No. 8 & 9",
  addressLine2: "Kel. Gunung Bahagia, Kec. Balikpapan Selatan",
  city: "Kota Balikpapan, Kalimantan Timur",
  landmark: "Dekat Gunung Bakaran / Ring Road & Bandara SAMS Sepinggan",
  coordinates: "1°15'58\"S 116°53'12\"E",
  whatsappDisplay: "+62 812-••••-••••",
  contactEmail: "hello@ambitionskate-bpn.id",
  contactHref: "#store",
  shopeeHandle: "Ambition__Skateshop",
  shopeeUrl: "https://shopee.co.id/search?keyword=Ambition__Skateshop",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ambition+Skateshop+Balikpapan",
  hours: "Setiap Hari · 13.00 – 21.00 WITA (kontak admin disamarkan untuk demo)",
  stockedBrands: [
    "Puppets Skateboards",
    "Motion Skateboards",
    "Zealot Skateboards",
    "Independent Trucks",
    "Primitive",
    "Votive Wheels",
    "Mounke Wheels",
  ],
};

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortIdr(amount: number): string {
  if (amount >= 1_000_000) {
    const jt = amount / 1_000_000;
    return `Rp ${Number.isInteger(jt) ? jt : jt.toFixed(2).replace(/0$/, "")}jt`;
  }
  return `Rp ${Math.round(amount / 1000)}k`;
}

export const RAIL_DECKS: RailDeckItem[] = [
  {
    id: "puppets-horizon-825",
    name: "Puppets Horizon 8.25\"",
    brand: "Puppets Deck",
    series: "Puppets · Local Pro",
    width: "8.25\"",
    priceIdr: 650000,
    tag: "Rp 650k",
    description: "7-ply hard rock maple lokal favorit skater Balikpapan dengan pop responsif dan medium concave untuk street maupun park.",
    details: ["8.25\" × 31.9\"", "14.25\" wheelbase", "7-ply maple", "Medium concave"],
    image: "https://cdn.21st.dev/assets/mirror/7f/7f518c4d5952583600930c47944c6137d2f03c63d22430fd5ef2877ef524c435.webp",
  },
  {
    id: "motion-grid-80",
    name: "Motion Grid Fade 8.0\"",
    brand: "Motion Skateboards",
    series: "Motion · Street Series",
    width: "8.0\"",
    priceIdr: 585000,
    tag: "Rp 585k",
    description: "Deck teknis 8.0\" dengan mellow concave untuk flip cepat dan kontrol ledge yang presisi di jalanan kota.",
    details: ["8.0\" × 31.5\"", "14.0\" wheelbase", "7-ply maple", "Mellow concave"],
    image: "https://cdn.21st.dev/assets/mirror/3e/3ec6f6c0917723a5b14f0a51c8df70b61fdc45cd16e690a83c7e4852e3394ef8.webp",
  },
  {
    id: "zealot-still-water-85",
    name: "Zealot Still Water 8.5\"",
    brand: "Zealot Skateboards",
    series: "Zealot · Team Edition",
    width: "8.5\"",
    priceIdr: 890000,
    tag: "Rp 890k",
    description: "Papan lebar 8.5\" untuk transisi bowl, curb agresif, dan stabilitas landing kecepatan tinggi.",
    details: ["8.5\" × 32.1\"", "14.38\" wheelbase", "7-ply maple", "Medium concave"],
    image: "https://cdn.21st.dev/assets/mirror/4d/4da161bb017429f4badf13681171f08542821bf03411cbaf863685a08d8811c4.webp",
  },
  {
    id: "import-ink-lab-838",
    name: "Import Ink Lab 8.38\"",
    brand: "Import Pro Stock",
    series: "Import · Pro Series",
    width: "8.38\"",
    priceIdr: 1150000,
    tag: "Rp 1.15jt",
    description: "Maple impor press-dingin dengan steep concave untuk flick tajam dan daya tahan tinggi untuk sesi harian.",
    details: ["8.38\" × 32.0\"", "14.25\" wheelbase", "Cold-pressed maple", "Steep concave"],
    image: "https://cdn.21st.dev/assets/mirror/6a/6a173e7be217db37d3c7c59c530020f075a3efd540d7ce07e54bdb7a7e08f18d.webp",
  },
  {
    id: "ambition-after-dark-80",
    name: "After Dark 8.0\"",
    brand: "Ambition Curated",
    series: "Balikpapan Night Session",
    width: "8.0\"",
    priceIdr: 620000,
    tag: "Rp 620k",
    description: "Grafis hitam pekat dengan aksen kontras tinggi — diracik untuk sesi malam di spot beton Balikpapan.",
    details: ["8.0\" × 31.5\"", "14.0\" wheelbase", "7-ply maple", "Medium concave"],
    image: "https://cdn.21st.dev/assets/mirror/02/0202600c57df636bbde83892886683852084986b925f4fdc9f7aae89c2d9be5a.webp",
  },
  {
    id: "contour-kalimantan-825",
    name: "Contour Lines 8.25\"",
    brand: "Puppets Deck",
    series: "Borneo Contour",
    width: "8.25\"",
    priceIdr: 675000,
    tag: "Rp 675k",
    description: "Garis topografi krem-cokelat terinspirasi peta spot street Kalimantan Timur, dengan grip window bersih.",
    details: ["8.25\" × 31.9\"", "14.25\" wheelbase", "7-ply maple", "Mellow concave"],
    image: "https://cdn.21st.dev/assets/mirror/63/6319ee8514000eb5c0040f9cbb7e04dbcc685e8a29ec341baafa7f387fe7329f.webp",
  },
  {
    id: "raw-flame-tail-85",
    name: "Raw Veneer Flame 8.5\"",
    brand: "Motion Skateboards",
    series: "Raw · Transition",
    width: "8.5\"",
    priceIdr: 795000,
    tag: "Rp 795k",
    description: "Natural maple veneer dengan grafis api merah di bagian tail, siap dipasangkan dengan trucks 149mm.",
    details: ["8.5\" × 32.1\"", "14.38\" wheelbase", "7-ply maple", "Steep concave"],
    image: "https://cdn.21st.dev/assets/mirror/5b/5bc21abe7b0d74beee04f22e9d0beab9775cc5e05dc30cd3e64085a90222f5a2.webp",
  },
  {
    id: "halftone-coast-838",
    name: "Halftone Coast 8.38\"",
    brand: "Zealot Skateboards",
    series: "East Coast · Halftone",
    width: "8.38\"",
    priceIdr: 840000,
    tag: "Rp 840k",
    description: "Cetakan halftone ombak pesisir dengan balance nose-tail simetris untuk all-terrain skateboarding.",
    details: ["8.38\" × 32.0\"", "14.25\" wheelbase", "7-ply maple", "Medium concave"],
    image: "https://cdn.21st.dev/assets/mirror/1f/1fb9742d3886168954b81277d70db0449770a2ef6f0368633a2020b9c0b432a6.webp",
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "indy-primitive-trucks",
    name: "Independent × Primitive Stage 11 Trucks",
    brand: "Independent",
    category: "Trucks",
    priceIdr: 1250000,
    image: "/images/hero-2.jpg",
    spec: "139mm / 144mm · Raw Silver Set of 2",
    featured: true,
    badge: "Best Seller",
  },
  {
    id: "puppets-pro-deck-card",
    name: "Puppets Horizon 8.25\" Pro Deck",
    brand: "Puppets Deck",
    category: "Decks",
    priceIdr: 650000,
    image: "https://cdn.21st.dev/assets/mirror/7f/7f518c4d5952583600930c47944c6137d2f03c63d22430fd5ef2877ef524c435.webp",
    imageMode: "contain-deck",
    spec: "8.25\" × 31.9\" · Free Basic Grip Tape",
    featured: true,
    badge: "Local Favorite",
  },
  {
    id: "motion-street-deck-card",
    name: "Motion Skateboards 8.0\" Street Deck",
    brand: "Motion Skateboards",
    category: "Decks",
    priceIdr: 585000,
    image: "https://cdn.21st.dev/assets/mirror/5b/5bc21abe7b0d74beee04f22e9d0beab9775cc5e05dc30cd3e64085a90222f5a2.webp",
    imageMode: "contain-deck",
    spec: "8.0\" × 31.5\" · 7-Ply Canadian Maple",
    featured: true,
  },
  {
    id: "votive-wheels-53",
    name: "Votive Urethane Wheels 53mm 99A",
    brand: "Votive",
    category: "Wheels",
    priceIdr: 365000,
    image: "/images/prod-wheels.jpg",
    spec: "53mm · 99A Street Formula · Set of 4",
    featured: true,
  },
  {
    id: "ambition-core-beanie",
    name: "Ambition Core Ribbed Knit Beanie",
    brand: "Ambition Apparel",
    category: "Apparel",
    priceIdr: 185000,
    image: "/images/beanie-1.jpg",
    spec: "Charcoal & Earth Tones · Heavyweight Ribbed Knit",
    featured: true,
  },
  {
    id: "street-work-overshirt",
    name: "Balikpapan Street Bomber Jacket",
    brand: "Ambition Apparel",
    category: "Apparel",
    priceIdr: 445000,
    image: "/images/jacket-1.jpg",
    spec: "Rust Terracotta · Water-Repellent Nylon · S–XL",
    featured: true,
  },
  {
    id: "mounke-wheels-52",
    name: "Mounke Technical Wheels 52mm 101A",
    brand: "Mounke",
    category: "Wheels",
    priceIdr: 325000,
    image: "/images/prod-wheels.jpg",
    spec: "52mm · 101A Flatspot Resistant · Set of 4",
    featured: false,
  },
  {
    id: "ambition-fullset-starter",
    name: "Ambition Ready-to-Roll Fullset 8.0\"",
    brand: "Ambition Custom Build",
    category: "Fullset",
    priceIdr: 1550000,
    image: "https://cdn.21st.dev/assets/mirror/4d/4da161bb017429f4badf13681171f08542821bf03411cbaf863685a08d8811c4.webp",
    imageMode: "contain-deck",
    spec: "Deck + Trucks + Votive Wheels + ABEC-7 + Grip",
    featured: false,
    badge: "Fullset",
  },
];

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: "season-drop",
    eyebrow: "Past Season & Local Drop · Balikpapan",
    headline: "UP TO 30% OFF",
    subline: "Skateboards, Parts, Fullset & Street Apparel",
    note: "Stok terbatas di toko fisik Balikpapan Selatan & katalog online.",
    ctaLabel: "Lihat Katalog",
    ctaHref: "#products",
  },
  {
    id: "fullset-build",
    eyebrow: "Free Assembly & Grip Setup",
    headline: "FULLSET READY",
    subline: "Rakit Papan Impianmu dari Rp 1,55 Juta",
    note: "Konsultasi ukuran deck, trucks & hardness wheels langsung bareng tim Ambition.",
    ctaLabel: "Lihat Deck Wall",
    ctaHref: "#deck-wall",
  },
  {
    id: "support-local",
    eyebrow: "Support Your Local Skateshops",
    headline: "BALIKPAPAN SK8",
    subline: "Puppets · Motion · Zealot · Independent · Votive",
    note: "Skater-owned since day one. Melayani Kalimantan Timur & seluruh Indonesia.",
    ctaLabel: "Info Toko",
    ctaHref: "#store",
  },
];
