import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/Icons";
import { VILLAGE_INFO } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Alamat kantor, jam layanan, dan kontak resmi Pemerintah Desa Purwodadi.",
};

const CONTACT_CARDS = [
  {
    label: "Alamat Balai Desa",
    value: VILLAGE_INFO.address,
    icon: "mapPin" as const,
  },
  {
    label: "Jam Pelayanan",
    value: VILLAGE_INFO.hours,
    icon: "clock" as const,
  },
  {
    label: "Telepon & WhatsApp",
    value: `${VILLAGE_INFO.phone} · ${VILLAGE_INFO.whatsapp}`,
    icon: "phone" as const,
  },
  {
    label: "Email Resmi",
    value: VILLAGE_INFO.email,
    icon: "mail" as const,
  },
];

export default function KontakPage() {
  return (
    <div className="bg-surface">
      <PageHeader
        badge="Hubungi Kami"
        title="Informasi Kontak Kantor Desa"
        description="Alamat lengkap, jam pelayanan, dan kanal komunikasi resmi untuk menghubungi Pemerintah Desa Purwodadi."
      />

      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="mx-auto max-w-4xl">
            {/* Header */}
            <div className="mb-8 text-center">
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
                Informasi Kantor Desa
              </h2>
              <p className="mt-3 font-body text-body-lg text-on-surface-variant">
                Tim pelayanan kami siap melayani masyarakat pada hari dan jam kerja
              </p>
            </div>

            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {CONTACT_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex items-start gap-4 rounded-lg border border-outline-variant bg-surface-subtle p-5 shadow-sm"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-mint-soft text-primary">
                    <Icon name={card.icon} size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-outline">
                      {card.label}
                    </p>
                    <p className="mt-1 break-words font-title text-title-lg text-on-surface">
                      {card.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Location Highlight */}
            <div className="local-grid-bg mt-8 rounded-xl border border-outline-variant bg-mint-soft/50 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                    <Icon name="navigation" size={20} />
                  </span>
                  <div>
                    <p className="font-title text-title-lg text-on-surface">
                      Titik Lokasi Kantor
                    </p>
                    <p className="mt-1 font-label text-label-md tabular-nums text-outline">
                      {VILLAGE_INFO.coordinates}
                    </p>
                  </div>
                </div>
                <span className="badge-gold shrink-0">Akses Utama</span>
              </div>
              <p className="mt-4 border-t border-outline-variant pt-4 font-body text-body-md text-on-surface-variant">
                Terletak di jalur utama {VILLAGE_INFO.district}, dilengkapi area
                parkir roda dua, roda empat, dan akses ramah disabilitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Peta Desa Section */}
      <section className="border-t border-outline-variant bg-surface-subtle py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="mx-auto max-w-6xl">
            {/* Header */}
            <div className="mb-8 text-center">
              <span className="badge-gold">Lokasi & Navigasi</span>
              <h2 className="mt-4 font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
                Peta Desa Purwodadi
              </h2>
              <p className="mt-3 font-body text-body-lg text-on-surface-variant">
                Menampilkan Peta Desa dengan <span className="font-semibold text-primary">Interest Point</span> area penting di wilayah Desa Purwodadi
              </p>
            </div>

            {/* Map Container */}
            <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-elevated">
              <div className="relative h-0 pb-[56.25%]">
                <iframe
                  src={VILLAGE_INFO.mapUrl}
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi Desa Purwodadi"
                />
              </div>
              
              {/* Map Footer Info */}
              <div className="border-t border-outline-variant bg-surface px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <Icon name="mapPin" size={16} className="text-primary" />
                    <span className="font-label text-label-md">
                      {VILLAGE_INFO.address}
                    </span>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VILLAGE_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Icon name="navigation" size={16} />
                    <span>Buka di Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-center">
                <Icon name="mapPin" size={24} className="mx-auto text-primary" />
                <p className="mt-2 font-title text-title-md text-on-surface">Lokasi Strategis</p>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  Dekat jalur utama kecamatan
                </p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-center">
                <Icon name="landmark" size={24} className="mx-auto text-primary" />
                <p className="mt-2 font-title text-title-md text-on-surface">Balai Desa</p>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  Kantor pelayanan publik
                </p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-center">
                <Icon name="navigation" size={24} className="mx-auto text-primary" />
                <p className="mt-2 font-title text-title-md text-on-surface">Mudah Diakses</p>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  Ramah kendaraan & pejalan kaki
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
