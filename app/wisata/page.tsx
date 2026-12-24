import type { Metadata } from "next";
import Link from "next/link";
import { CivicVisual } from "@/components/CivicVisual";
import { Icon } from "@/components/Icons";
import { TOURISM_DESTINATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Wisata",
  description:
    "Destinasi ekowisata, ruang terbuka hijau, dan galeri produk lokal Desa Purwodadi.",
};

export default function WisataPage() {
  return (
    <div className="bg-surface">
      {/* Header Section */}
      <section className="border-b border-outline-variant bg-surface py-16 sm:py-20 lg:py-24">
        <div className="container-desa">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-display-lg-mobile text-on-surface md:text-headline-lg">
              Wisata Alam & Ruang Publik Desa
            </h1>
            <p className="mt-4 font-body text-body-lg text-on-surface-variant">
              Nikmati udara sejuk perbukitan, jalur jalan santai ramah keluarga, serta galeri kerajinan dan kopi lokal di Desa Purwodadi
            </p>
          </div>
        </div>
      </section>

      {/* Tourism Destinations */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {TOURISM_DESTINATIONS.map((spot) => (
              <article
                key={spot.name}
                className="group flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
              >
                <div className="overflow-hidden">
                  <CivicVisual
                    variant={spot.visual}
                    caption={spot.tag}
                    aspectClassName="aspect-[16/10] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-4">
                    <div>
                      <span className={`${spot.featured ? "badge-gold" : "badge-mint"} transition-all duration-300 hover:scale-110`}>
                        {spot.tag}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-on-surface transition-colors group-hover:text-primary">
                      {spot.name}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {spot.description}
                    </p>

                    <dl className="space-y-3 border-t border-outline-variant pt-4 font-body text-body-md">
                      <div className="flex items-start gap-3 text-on-surface-variant">
                        <Icon name="mapPin" size={18} className="mt-0.5 shrink-0 text-primary" />
                        <dd>{spot.location}</dd>
                      </div>
                      <div className="flex items-center gap-3 text-on-surface-variant">
                        <Icon name="clock" size={18} className="shrink-0 text-primary" />
                        <dd className="tabular-nums">{spot.hours}</dd>
                      </div>
                      <div className="flex items-center gap-3 font-medium text-gold-text">
                        <Icon name="award" size={18} className="shrink-0 text-gold-accent" />
                        <dd className="tabular-nums">{spot.ticket}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
