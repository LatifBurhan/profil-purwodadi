"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CivicVisual } from "@/components/CivicVisual";
import { Icon } from "@/components/Icons";
import { VILLAGE_INFO } from "@/lib/navigation";
import { POTENTIAL_HIGHLIGHTS } from "@/lib/data";

export default function HomePage() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Selamat Datang di Desa Purwodadi";
  const typingSpeed = 100; // milliseconds per character

  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-surface">
      {/* Hero Section — Modern Green Civic */}
      <section 
        className="relative flex min-h-screen items-center overflow-hidden border-b border-outline-variant py-16 sm:py-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1593526613712-7b4b9a707330?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay untuk membuat teks terbaca */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        
        <div className="container-desa relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            {/* Hero Text */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-accent/60 bg-gold-accent/20 px-4 py-1.5 font-label text-label-lg text-gold-soft backdrop-blur-md">
                  <Icon name="shieldCheck" size={16} />
                  Portal Resmi Desa
                </span>
              </div>

              <h1 className="font-display text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
                {displayedText}
                <span className="inline-block w-1 animate-pulse bg-gold-soft ml-1">|</span>
              </h1>

              <p className="mx-auto max-w-2xl font-body text-body-lg text-white/90">
                Portal resmi pelayanan publik, transparansi pembangunan, serta informasi
                potensi unggulan dan wisata Desa Purwodadi yang bersih, modern, dan
                ramah warga.
              </p>

              <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
                <Link href="/profil-desa" className="btn-gold px-8 py-4 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95">
                  <span>Jelajahi Profil Desa</span>
                  <Icon name="arrowRight" size={20} />
                </Link>
                <Link 
                  href="/kontak" 
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-8 py-4 font-label text-lg text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/50 hover:bg-white/20 hover:shadow-xl active:scale-95"
                >
                  <Icon name="fileText" size={20} />
                  <span>Hubungi Desa</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Desa */}
      <section className="border-t border-outline-variant bg-surface py-10 sm:py-12 lg:py-14">
        <div className="container-desa">
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-outline-variant bg-surface-subtle p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <CivicVisual variant="leader" aspectClassName="aspect-square" />
            </div>
            <div className="space-y-4 lg:col-span-7">
              <span className="badge-mint">Sambutan Pemerintah Desa</span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Mewujudkan Desa yang Maju, Transparan, dan Ramah Warga
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Selamat datang di portal digital resmi Desa Purwodadi. Kehadiran
                platform ini menjadi komitmen kami untuk menghadirkan pelayanan publik
                yang cepat, terbuka, dan mudah diakses oleh seluruh masyarakat.
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                Mari bersama menjaga kerukunan, mengembangkan potensi lokal, serta
                merawat lingkungan desa agar terus nyaman dan sejahtera bagi generasi
                mendatang.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
                <div className="border-l-4 border-gold-accent pl-4">
                  <p className="font-title text-title-lg text-on-surface">
                    Hendra Wijaya, S.Sos.
                  </p>
                  <p className="font-label text-label-md text-outline">
                    Kepala Desa Purwodadi · Periode 2024 – 2030
                  </p>
                </div>
                <Link href="/struktur-pemerintahan" className="btn-secondary">
                  <span>Lihat Struktur Desa</span>
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Peta Desa Section */}
      <section className="border-t border-outline-variant bg-surface-subtle py-10 sm:py-12 lg:py-14">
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
          </div>
        </div>
      </section>

      {/* Potensi & Wisata Unggulan */}
      <section className="border-t border-outline-variant bg-surface py-10 sm:py-12 lg:py-14">
        <div className="container-desa">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="badge-gold">Keunggulan Lokal</span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Potensi &amp; Wisata Desa
              </h2>
              <p className="max-w-prose font-body text-body-md text-on-surface-variant">
                Jelajahi hasil bumi, karya UMKM, dan destinasi wisata alam yang dikelola
                bersama masyarakat Desa Purwodadi.
              </p>
            </div>
            <Link href="/potensi-desa" className="btn-primary shrink-0">
              <span>Lihat Semua Potensi</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {POTENTIAL_HIGHLIGHTS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface p-4 shadow-sm transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-primary hover:shadow-soft"
              >
                <CivicVisual
                  variant={item.visual}
                  caption={item.category}
                  aspectClassName="aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col justify-between gap-3 px-2 pb-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={item.featured ? "badge-gold" : "badge-mint"}>
                        {item.category}
                      </span>
                      <Icon
                        name="arrowUpRight"
                        size={16}
                        className="text-outline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      />
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="font-label text-label-md text-outline">
                      {item.subtitle}
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <p className="border-t border-outline-variant pt-3 font-label text-label-md font-semibold tabular-nums text-primary">
                    {item.metric}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
