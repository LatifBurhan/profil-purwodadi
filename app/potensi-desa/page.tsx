import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        breadcrumb="Potensi Desa"
        badge="Ekonomi & Komoditas"
        title="Potensi Unggulan Desa Purwodadi"
        description="Sumber daya alam produktif, pelaku usaha kreatif, serta inovasi lokal yang menjadi penggerak utama perekonomian masyarakat."
      />

      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa space-y-10">
          {POTENTIAL_SECTORS.map((sector, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={sector.title}
                className="grid grid-cols-1 items-center gap-8 rounded-xl border border-outline-variant bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                  <CivicVisual
                    variant={sector.visual}
                    caption={sector.badge}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>

                <div className={`space-y-5 lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                  <span className={index === 2 ? "badge-gold" : "badge-mint"}>
                    {sector.badge}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
                    {sector.title}
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant">
                    {sector.summary}
                  </p>
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    {sector.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-outline-variant bg-mint-soft/60 p-3.5"
                      >
                        <p className="font-label text-label-md text-outline">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-title text-title-md tabular-nums text-primary">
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

      <section className="border-t border-outline-variant bg-surface-subtle py-section-sm">
        <div className="container-desa flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Tertarik Bermitra atau Memasarkan Produk Lokal?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Hubungi unit BUMDes &amp; layanan informasi ekonomi melalui kanal kontak
              resmi.
            </p>
          </div>
          <Link href="/kontak" className="btn-primary shrink-0">
            <span>Hubungi Pengelola</span>
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
