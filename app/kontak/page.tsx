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
        breadcrumb="Kontak"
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
    </div>
  );
}
