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
      {/* Dark Forest Green CTA Bar */}
      <div className="container-desa relative z-10 py-6 sm:py-8">
        <div className="local-grid-light relative overflow-hidden rounded-lg border border-outline-variant bg-primary px-5 py-5 text-on-primary shadow-elevated sm:px-8 sm:py-6">
          <div className="relative flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-accent/60 bg-gold-accent/15 px-2.5 py-0.5 font-label text-label-sm text-gold-soft">
                <Icon name="messageSquare" size={12} />
                Portal Digital Desa
              </span>
              <h2 className="font-headline text-title-lg text-on-primary sm:text-headline-sm">
                Jelajahi Informasi dan Potensi Desa Purwodadi
              </h2>
              <p className="font-body text-body-sm text-mint-soft/90">
                Temukan profil lengkap desa, potensi wisata, struktur pemerintahan, dan informasi penting lainnya melalui portal resmi {VILLAGE_INFO.name}.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <Link href="/profil-desa" className="btn-gold whitespace-nowrap px-4 py-2">
                <Icon name="info" size={14} />
                <span>Profil Lengkap</span>
              </Link>
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-on-primary/30 bg-on-primary/10 px-4 py-2 font-label text-label-md text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent"
              >
                <Icon name="mail" size={14} />
                <span>Hubungi Desa</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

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
                      className="font-body text-[11px] text-white/70 transition-colors duration-state-change ease-state-change hover:text-gold-soft"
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
                      className="inline-flex items-center gap-1 font-body text-[11px] text-white/70 transition-colors duration-state-change ease-state-change hover:text-gold-soft"
                    >
                      <Icon name="chevronRight" size={10} className="text-gold-soft" />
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
