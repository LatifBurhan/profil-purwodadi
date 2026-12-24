import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        breadcrumb="Wisata"
        badge="Destinasi & Rekreasi"
        title="Wisata Alam & Ruang Publik Desa"
        description="Nikmati udara sejuk perbukitan, jalur jalan santai ramah keluarga, serta galeri kerajinan dan kopi lokal di Desa Purwodadi."
      />

      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TOURISM_DESTINATIONS.map((spot) => (
              <article
                key={spot.name}
                className="flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface p-4 shadow-sm"
              >
                <CivicVisual
                  variant={spot.visual}
                  caption={spot.tag}
                  aspectClassName="aspect-[16/10]"
                />

                <div className="flex flex-1 flex-col justify-between gap-5 px-2 pb-2 pt-5">
                  <div className="space-y-3">
                    <div>
                      <span className={spot.featured ? "badge-gold" : "badge-mint"}>
                        {spot.tag}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-on-surface">
                      {spot.name}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {spot.description}
                    </p>

                    <dl className="space-y-2 border-t border-outline-variant pt-4 font-body text-body-md">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <Icon name="mapPin" size={15} className="text-primary" />
                        <dt className="sr-only">Lokasi</dt>
                        <dd>{spot.location}</dd>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <Icon name="clock" size={15} className="text-primary" />
                        <dt className="sr-only">Jam buka</dt>
                        <dd className="tabular-nums">{spot.hours}</dd>
                      </div>
                      <div className="flex items-center gap-2 font-medium text-gold-text">
                        <Icon name="award" size={15} className="text-gold-accent" />
                        <dt className="sr-only">Tiket</dt>
                        <dd className="tabular-nums">{spot.ticket}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="border-t border-outline-variant pt-4">
                    <p className="mb-2 font-label text-label-sm uppercase text-outline">
                      Fasilitas Tersedia
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {spot.facilities.map((facility) => (
                        <li
                          key={facility}
                          className="rounded-full bg-mint-soft px-2.5 py-1 font-label text-label-md text-on-primary-container"
                        >
                          {facility}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Panduan Kunjungan */}
      <section className="border-t border-outline-variant bg-surface-subtle py-section-sm">
        <div className="container-desa">
          <div className="grid grid-cols-1 items-center gap-6 rounded-xl border border-outline-variant bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-8">
              <span className="badge-mint">Panduan Kunjungan</span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Rencanakan Kunjungan Rombongan atau Edukasi
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Untuk rombongan sekolah, komunitas, atau studi banding desa, silakan
                hubungi pengelola terlebih dahulu agar kami dapat menyiapkan pemandu dan
                area parkir khusus.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/kontak" className="btn-primary w-full sm:w-auto">
                <span>Koordinasi Kunjungan</span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
