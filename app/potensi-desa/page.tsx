import type { Metadata } from "next";
import Link from "next/link";
import { CivicVisual } from "@/components/CivicVisual";
import { Icon } from "@/components/Icons";
import { POTENTIAL_SECTORS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Potensi Desa",
  description:
    "Potensi unggulan Desa Purwodadi di sektor pertanian organik, UMKM, ekonomi kreatif, dan ekowisata.",
};

export default function PotensiDesaPage() {
  return (
    <div className="bg-surface">
      {/* Header Section */}
      <section className="border-b border-outline-variant bg-surface py-16 sm:py-20 lg:py-24">
        <div className="container-desa">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-display-lg-mobile text-on-surface md:text-headline-lg">
              Potensi Unggulan Desa Purwodadi
            </h1>
            <p className="mt-4 font-body text-body-lg text-on-surface-variant">
              Sumber daya alam produktif, pelaku usaha kreatif, serta inovasi lokal yang menjadi penggerak utama perekonomian masyarakat
            </p>
          </div>
        </div>
      </section>

      {/* Potential Sectors */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa space-y-12">
          {POTENTIAL_SECTORS.map((sector, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={sector.title}
                className="grid grid-cols-1 items-center gap-8 rounded-xl border border-outline-variant bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated sm:p-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-lg">
                    <CivicVisual
                      variant={sector.visual}
                      caption={sector.badge}
                      aspectClassName="aspect-[16/10]"
                    />
                  </div>
                </div>

                <div className={`space-y-5 lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                  <span className={`${index === 2 ? "badge-gold" : "badge-mint"} transition-all duration-300 hover:scale-110`}>
                    {sector.badge}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
                    {sector.title}
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
                    {sector.summary}
                  </p>
                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                    {sector.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-outline-variant bg-mint-soft/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
                      >
                        <p className="font-label text-label-md text-outline">
                          {metric.label}
                        </p>
                        <p className="mt-2 font-title text-title-lg tabular-nums text-primary">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
