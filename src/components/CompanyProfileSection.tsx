import { Clock, EyeOff, MapPin, Navigation, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { STORE_INFO } from "@/data/ambition";

export function CompanyProfileSection() {
  return (
    <section id="culture" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-2 font-mono text-xs text-[#a5a59f]">
          <span aria-hidden="true">↳</span>
          <span>Company Profile · Culture, Founder &amp; Balikpapan Store</span>
        </div>

        <div className="grid grid-cols-1 border border-[#262626] bg-[#141414] lg:grid-cols-12">
          {/* Left Panel: Founder & Skate Culture */}
          <div className="flex flex-col justify-between border-b border-[#262626] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2c2c28] bg-[#1a1a1a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4d4ce]">
                <ShieldCheck className="size-3 text-[#c81e2b]" />
                Skater-Owned &amp; Operated
              </span>

              <h2 className="font-pixel mt-5 text-3xl font-medium leading-[1.1] text-[#f3f3ef] sm:text-4xl">
                Built From Balikpapan&apos;s Streets, Backed by Real Riders
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#a8a8a1]">
                <strong className="font-medium text-[#f3f3ef]">{STORE_INFO.fullName}</strong>{" "}
                (dikenal juga sebagai <span className="text-[#d4d4ce]">{STORE_INFO.altName}</span>)
                bukan sekadar toko ritel—kami adalah ruang temu, bengkel rakit papan, dan rumah bagi
                komunitas skateboard di Kota Balikpapan dan Kalimantan Timur.
              </p>

              {/* Founder Spotlight Card */}
              <div className="mt-6 rounded-lg border border-[#262626] bg-[#191919] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e2b]">
                    Founder &amp; Rider
                  </p>
                  <p className="font-mono text-[10px] text-[#8f8f8a]">Asian Games 2018</p>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-[#f3f3ef]">
                  {STORE_INFO.founder}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#a3a39d]">
                  Atlet skateboard profesional asal Balikpapan yang memperkuat Timnas Skateboard
                  Indonesia pada ajang bersejarah{" "}
                  <span className="text-[#f3f3ef]">Asian Games 2018</span> bersama jajaran skater
                  terbaik Tanah Air. Pengalaman bertanding di panggung Asia dibawa langsung ke
                  kurasi setiap deck, trucks, dan wheels yang tersedia di rak Ambition.
                </p>
              </div>
            </div>

            {/* Bottom Culture Facts Row */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#262626] pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c77]">
                  Range Deck
                </p>
                <p className="mt-1 text-xs font-medium text-[#f3f3ef] sm:text-sm">
                  Rp 585k – 3jt+
                </p>
                <p className="text-[11px] text-[#8f8f8a]">Lokal, impor &amp; fullset</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c77]">
                  Movement
                </p>
                <p className="mt-1 text-xs font-medium text-[#f3f3ef] sm:text-sm">
                  Support Local
                </p>
                <p className="text-[11px] text-[#8f8f8a]">Stockist scene Indo</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7c77]">
                  Workshop
                </p>
                <p className="mt-1 text-xs font-medium text-[#f3f3ef] sm:text-sm">
                  Custom Setup
                </p>
                <p className="text-[11px] text-[#8f8f8a]">Grip &amp; tune-up</p>
              </div>
            </div>
          </div>

          {/* Right Panel: Physical Store Balikpapan (Masked Contact) */}
          <div id="store" className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f3f3ef]">
                  <Store className="size-3.5 text-[#c81e2b]" />
                  Balikpapan HQ
                </span>
                <span className="font-mono text-[10px] text-[#7c7c77]">
                  {STORE_INFO.coordinates}
                </span>
              </div>

              <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-lg border border-[#262626] bg-[#111111]">
                <img
                  src="/images/skate-4.jpg"
                  alt="Ambition Skateshop Balikpapan street skate setup"
                  loading="lazy"
                  className="size-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                    Offline Store · Balikpapan Selatan
                  </p>
                  <p className="text-sm font-medium text-white">{STORE_INFO.addressLine1}</p>
                </div>
              </div>

              <dl className="mt-5 space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#c81e2b]" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#7c7c77]">
                      Alamat Toko
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[#e6e6e0]">
                      {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}, {STORE_INFO.city}
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#8f8f8a]">{STORE_INFO.landmark}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-[#8f8f8a]" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#7c7c77]">
                      Jam Operasional
                    </dt>
                    <dd className="mt-0.5 text-[#d4d4ce]">{STORE_INFO.hours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EyeOff className="mt-0.5 size-4 shrink-0 text-[#8f8f8a]" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#7c7c77]">
                      Kontak Admin (Disamarkan)
                    </dt>
                    <dd className="mt-0.5 font-mono text-[#f3f3ef]">
                      {STORE_INFO.whatsappDisplay} · {STORE_INFO.contactEmail}
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#8f8f8a]">
                      Nomor pribadi disamarkan untuk tampilan demo · Shopee:{" "}
                      <span className="text-[#d4d4ce]">{STORE_INFO.shopeeHandle}</span>
                    </p>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#2d2d29] bg-[#1a1a1a] px-4 py-2.5 text-xs font-medium text-[#f3f3ef] transition-colors hover:border-[#4b4b45] hover:bg-[#222222]"
              >
                <Navigation className="size-3.5" />
                Google Maps
              </a>
              <a
                href={STORE_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#f3f3ef] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-opacity hover:opacity-90"
              >
                <ShoppingBag className="size-3.5" />
                Shopee Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
