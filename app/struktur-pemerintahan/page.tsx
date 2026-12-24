import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        breadcrumb="Struktur Pemerintahan"
        badge="Organisasi Desa"
        title="Struktur Pemerintahan Desa Purwodadi"
        description="Susunan pimpinan, sekretariat, kepala seksi, serta mitra pengawasan BPD yang menjalankan roda pelayanan publik secara akuntabel."
      />

      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa space-y-10">
          {/* Level 1: Kepala Desa */}
          <div className="mx-auto max-w-md">
            {lead.map((person) => (
              <article
                key={person.name}
                className="local-grid-light flex flex-col items-center rounded-xl border border-gold-accent/40 bg-primary p-8 text-center text-on-primary shadow-elevated"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/15 font-display text-headline-sm font-bold text-gold-soft ring-1 ring-gold-accent/60">
                  {person.initials}
                </span>
                <span className="mt-4 inline-flex items-center rounded-full border border-gold-accent/50 bg-gold-accent/20 px-3 py-1 font-label text-label-sm text-gold-soft">
                  {person.role}
                </span>
                <h2 className="mt-3 font-headline text-headline-sm text-on-primary">
                  {person.name}
                </h2>
                <p className="mt-1 font-body text-body-md text-mint-soft/90">
                  {person.unit}
                </p>
                <p className="mt-3 font-label text-label-md tabular-nums text-mint-soft/80">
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
            <div className="mb-6 flex items-center gap-3">
              <span className="badge-gold">Sekretariat &amp; Urusan</span>
              <span className="h-px flex-1 bg-outline-variant" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {executives.map((person) => (
                <article key={person.name} className="card-elevated">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-mint-soft font-display text-title-md font-bold text-primary">
                      {person.initials}
                    </span>
                    <div>
                      <p className="font-label text-label-md text-gold-text">
                        {person.role}
                      </p>
                      <h3 className="font-title text-title-md text-on-surface">
                        {person.name}
                      </h3>
                    </div>
                  </div>
                  <p className="border-t border-outline-variant pt-3 font-body text-body-md text-on-surface-variant">
                    {person.unit}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Level 3: Pelaksana Teknis & BPD */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="badge-mint">Kepala Seksi &amp; BPD</span>
              <span className="h-px flex-1 bg-outline-variant" />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {sections.map((person) => (
                <article key={person.name} className="card-elevated">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mint-soft font-display text-title-md font-bold text-primary">
                    {person.initials}
                  </span>
                  <div className="space-y-1">
                    <p className="font-label text-label-md text-gold-text">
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
