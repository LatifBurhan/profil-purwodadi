import type { Metadata } from "next";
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
      {/* Header Section */}
      <section className="border-b border-outline-variant bg-surface py-16 sm:py-20 lg:py-24">
        <div className="container-desa">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-display-lg-mobile text-on-surface md:text-headline-lg">
              Informasi Kontak Kantor Desa
            </h1>
            <p className="mt-4 font-body text-body-lg text-on-surface-variant">
              Alamat lengkap, jam pelayanan, dan kanal komunikasi resmi untuk menghubungi Pemerintah Desa Purwodadi
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="mx-auto max-w-5xl">
            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {CONTACT_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex items-start gap-6 rounded-xl border border-outline-variant bg-surface-subtle p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
                >
                  <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-primary transition-all duration-300 hover:scale-110 hover:rotate-6">
                    <Icon name={card.icon} size={28} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-lg font-semibold text-outline">
                      {card.label}
                    </p>
                    <p className="mt-2 break-words font-title text-title-lg text-on-surface leading-relaxed">
                      {card.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
