import Link from "next/link";
import { NAV_ITEMS, VILLAGE_INFO } from "@/lib/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { Icon } from "@/components/Icons";

const QUICK_SERVICES = [
  { label: "Profil Desa", href: "/profil-desa" },
  { label: "Struktur Pemerintahan", href: "/struktur-pemerintahan" },
  { label: "Potensi Desa", href: "/potensi-desa" },
  { label: "Destinasi Wisata", href: "/wisata" },
];

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-subtle">
      {/* Main Light Footer Surface */}
      <div className="local-grid-bg border-t border-outline-variant bg-primary py-6 sm:py-8">
        <div className="container-desa">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-3 lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandLogo />
                <div>
                  <p className="font-display text-body-lg font-bold text-white">
                    {VILLAGE_INFO.name}
                  </p>
                  <p className="font-label text-[11px] text-white/70">
                    {VILLAGE_INFO.district}
                  </p>
                </div>
              </Link>
              <p className="max-w-sm font-body text-[11px] leading-relaxed text-white/80">
                Portal resmi pelayanan publik, transparansi pembangunan, serta informasi
                potensi lokal dan wisata {VILLAGE_INFO.name} yang modern, asri, dan
                inklusif.
              </p>
              <div className="flex items-center gap-1.5 pt-1">
                <span role="status" aria-label="Layanan aktif" className="h-1.5 w-1.5 rounded-full bg-gold-soft" />
                <span className="font-label text-[11px] text-gold-soft">
                  Kantor Desa melayani sesuai jam kerja
                </span>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="space-y-2.5 lg:col-span-2">
              <h3 className="font-title text-[13px] text-white">Navigasi</h3>
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block font-body text-[11px] text-white/70 transition-all duration-300 ease-out hover:translate-x-2 hover:text-gold-soft hover:scale-110"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Services Column */}
            <div className="space-y-2.5 lg:col-span-3">
              <h3 className="font-title text-[13px] text-white">Halaman Utama</h3>
              <ul className="space-y-1.5">
                {QUICK_SERVICES.map((service) => (
                  <li key={service.label}>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1 font-body text-[11px] text-white/70 transition-all duration-300 ease-out hover:translate-x-2 hover:text-gold-soft hover:scale-110"
                    >
                      <Icon name="chevronRight" size={10} className="text-gold-soft transition-transform duration-300 group-hover:translate-x-1" />
                      <span>{service.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-2.5 lg:col-span-3">
              <h3 className="font-title text-[13px] text-white">
                Kantor Balai Desa
              </h3>
              <ul className="space-y-1.5 font-body text-[11px] text-white/80">
                <li className="flex items-start gap-1.5">
                  <Icon name="mapPin" size={12} className="mt-0.5 shrink-0 text-gold-soft" />
                  <span>{VILLAGE_INFO.address}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Icon name="clock" size={12} className="mt-0.5 shrink-0 text-gold-soft" />
                  <span>{VILLAGE_INFO.hours}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Icon name="phone" size={12} className="shrink-0 text-gold-soft" />
                  <span className="tabular-nums">{VILLAGE_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Icon name="mail" size={12} className="shrink-0 text-gold-soft" />
                  <span className="break-all">{VILLAGE_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-white/20 pt-3 sm:flex-row sm:items-center">
            <p className="font-label text-[10px] text-white/60">
              © 2026 Pemerintah {VILLAGE_INFO.name}. Seluruh hak cipta dilindungi.
            </p>
            <p className="font-label text-[10px] text-white/60">
              Dikelola dengan prinsip{" "}
              <span className="font-semibold text-gold-soft">
                Transparan, Modern &amp; Ramah Warga
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
