import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { OFFICIALS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Struktur Pemerintahan",
  description:
    "Susunan organisasi, pimpinan, dan perangkat pelayanan Pemerintah Desa Purwodadi.",
};

export default function StrukturPemerintahanPage() {
  const lead = OFFICIALS.filter((o) => o.level === "lead");
  const executives = OFFICIALS.filter((o) => o.level === "executive");
  const sections = OFFICIALS.filter((o) => o.level === "section");

  return (
    <div className="bg-surface">
      {/* Header Section */}
      <section className="border-b border-outline-variant bg-surface py-16 sm:py-20 lg:py-24">
        <div className="container-desa">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-display-lg-mobile text-on-surface md:text-headline-lg">
              Struktur Pemerintahan Desa Purwodadi
            </h1>
            <p className="mt-4 font-body text-body-lg text-on-surface-variant">
              Susunan pimpinan, sekretariat, kepala seksi, serta mitra pengawasan BPD yang menjalankan roda pelayanan publik secara akuntabel
            </p>
          </div>
        </div>
      </section>

      {/* Organization Structure */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa space-y-10">
          {/* Level 1: Kepala Desa */}
          <div className="mx-auto max-w-xl">
            {lead.map((person) => (
              <article
                key={person.name}
                className="local-grid-light flex flex-col items-center rounded-2xl border-2 border-gold-accent/40 bg-primary p-10 text-center text-on-primary shadow-elevated transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-elevated sm:p-12"
              >
                <span className="flex h-28 w-28 items-center justify-center rounded-2xl bg-white/15 font-display text-display-lg-mobile font-bold text-gold-soft ring-4 ring-gold-accent/60 transition-all duration-300 hover:scale-110 hover:rotate-6">
                  {person.initials}
                </span>
                <span className="mt-5 inline-flex items-center rounded-full border-2 border-gold-accent/50 bg-gold-accent/20 px-5 py-2 font-label text-label-lg font-semibold text-gold-soft">
                  {person.role}
                </span>
                <h2 className="mt-4 font-headline text-headline-lg text-on-primary">
                  {person.name}
                </h2>
                <p className="mt-2 font-body text-body-lg text-mint-soft/90">
                  {person.unit}
                </p>
                <p className="mt-4 font-label text-label-lg tabular-nums text-mint-soft/80">
                  Masa Bakti {person.tenure}
                </p>
              </article>
            ))}
          </div>

          <div
            className="mx-auto hidden h-8 w-px bg-outline-variant md:block"
            aria-hidden="true"
          />

          {/* Level 2: Sekretariat & Urusan */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="badge-gold text-base px-4 py-2">Sekretariat &amp; Urusan</span>
              <span className="h-px flex-1 bg-outline-variant" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {executives.map((person) => (
                <article key={person.name} className="rounded-xl border border-outline-variant bg-surface p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-elevated">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-mint-soft font-display text-headline-sm font-bold text-primary transition-all duration-300 hover:scale-110">
                      {person.initials}
                    </span>
                    <div>
                      <p className="font-label text-label-lg font-semibold text-gold-text">
                        {person.role}
                      </p>
                      <h3 className="font-title text-title-lg text-on-surface">
                        {person.name}
                      </h3>
                    </div>
                  </div>
                  <p className="border-t border-outline-variant mt-4 pt-4 font-body text-body-lg text-on-surface-variant">
                    {person.unit}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Level 3: Pelaksana Teknis & BPD */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="badge-mint text-base px-4 py-2">Kepala Seksi &amp; BPD</span>
              <span className="h-px flex-1 bg-outline-variant" />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {sections.map((person) => (
                <article key={person.name} className="rounded-xl border border-outline-variant bg-surface-subtle p-6 transition-all duration-300 hover:-translate-y-2 hover:border-gold-accent hover:shadow-sm">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold-soft font-display text-title-lg font-bold text-on-gold-accent transition-all duration-300 hover:scale-110 hover:rotate-6">
                    {person.initials}
                  </span>
                  <div className="mt-4 space-y-1">
                    <p className="font-label text-label-lg font-semibold text-gold-text">
                      {person.role}
                    </p>
                    <h3 className="font-title text-title-md text-on-surface">
                      {person.name}
                    </h3>
                  </div>
                  <p className="mt-auto border-t border-outline-variant pt-3 font-body text-body-md text-on-surface-variant">
                    {person.unit}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Callout */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-outline-variant bg-surface-subtle p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h3 className="font-title text-title-lg text-on-surface">
                Jam Pelayanan Kantor Desa
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Seluruh perangkat siap melayani pada Senin – Jumat pukul 08.00 – 15.00
                WIB.
              </p>
            </div>
            <Link href="/kontak" className="btn-primary shrink-0">
              <span>Hubungi Perangkat</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
