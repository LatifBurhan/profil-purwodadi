import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CivicVisual } from "@/components/CivicVisual";
import { Icon } from "@/components/Icons";
import {
  PROFILE_MILESTONES,
  VILLAGE_STATS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Profil Desa",
  description:
    "Sejarah, visi dan misi, wilayah administratif, serta fasilitas publik Desa Purwodadi.",
};

const MISSIONS = [
  "Menyelenggarakan pelayanan administrasi yang cepat, transparan, dan berbasis digital.",
  "Meningkatkan kualitas infrastruktur jalan, drainase, serta akses utilitas dasar di seluruh dusun.",
  "Mendorong kemandirian ekonomi lokal melalui penguatan pertanian berkelanjutan dan UMKM.",
  "Membangun lingkungan desa yang inklusif, bersih, aman, dan berwawasan lingkungan.",
];

export default function ProfilDesaPage() {
  return (
    <div className="bg-surface">
      <PageHeader
        breadcrumb="Profil Desa"
        badge="Tentang Desa Purwodadi"
        title="Mengenal Sejarah, Visi & Wilayah Kami"
        description="Gambaran menyeluruh mengenai identitas wilayah, arah pembangunan, sebaran dusun, serta fasilitas umum yang melayani seluruh masyarakat Desa Purwodadi."
      />

      {/* Overview & Visual */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="badge-mint">Profil Singkat</span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
                Desa Agraris yang Tumbuh Menjadi Kawasan Modern
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Desa Purwodadi terletak di kawasan hijau yang subur di Kecamatan
                Sejahtera, Kabupaten Harapan. Dengan luas wilayah{" "}
                <strong className="tabular-nums text-primary">14,8 km²</strong>, desa ini
                memadukan potensi pertanian produktif, sentra usaha kreatif, dan
                lingkungan hunian yang tertata.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                {VILLAGE_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-outline-variant bg-surface-subtle p-3"
                  >
                    <p className="font-display text-title-lg tabular-nums text-primary">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-label text-label-sm text-outline">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-outline-variant bg-surface p-3 shadow-soft">
                <CivicVisual
                  variant="civic"
                  caption="Balai Desa Purwodadi"
                  aspectClassName="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="border-y border-outline-variant bg-surface-subtle py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="local-grid-light rounded-xl border border-gold-accent/35 bg-primary p-8 text-on-primary shadow-soft lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/15 text-gold-soft">
                <Icon name="eye" size={20} />
              </span>
              <h2 className="mt-5 font-headline text-headline-sm text-on-primary">
                Visi Desa 2024 – 2030
              </h2>
              <p className="mt-3 font-body text-body-lg leading-relaxed text-mint-soft/95">
                &ldquo;Terwujudnya Desa Purwodadi yang maju, transparan, mandiri secara
                ekonomi, asri, dan nyaman sebagai ruang tumbuh bersama seluruh lapisan
                masyarakat.&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-outline-variant bg-surface p-8 shadow-sm lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-mint-soft text-primary">
                  <Icon name="target" size={20} />
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Misi Strategis
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {MISSIONS.map((mission, idx) => (
                  <li key={mission} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-accent bg-gold-soft font-label text-label-md font-semibold tabular-nums text-on-gold-accent">
                      {idx + 1}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      {mission}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="mb-8 max-w-2xl space-y-2">
            <span className="badge-gold">Jejak Perkembangan</span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-md">
              Tahapan Pertumbuhan Desa
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROFILE_MILESTONES.map((item) => (
              <article key={item.year} className="card-elevated">
                <span className="font-display text-headline-sm tabular-nums text-gold-text">
                  {item.year}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
