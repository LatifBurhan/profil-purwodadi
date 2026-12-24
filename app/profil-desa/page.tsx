import type { Metadata } from "next";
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
      {/* Sejarah Singkat Desa */}
      <section className="border-t border-outline-variant bg-surface py-8 sm:py-10 lg:py-12 pt-24">
        <div className="container-desa">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="text-center">
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Sejarah Singkat Desa Purwodadi
              </h2>
            </div>
            <div className="rounded-xl border border-outline-variant bg-surface-subtle p-6 sm:p-8">
              <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
                Desa Purwodadi terletak di kawasan hijau yang subur di Kecamatan Tepus, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta. Dengan luas wilayah{" "}
                <strong className="tabular-nums text-primary">14,8 km²</strong>, desa ini memadukan potensi pertanian produktif, sentra usaha kreatif, dan lingkungan hunian yang tertata.
              </p>
              <p className="mt-4 font-body text-body-lg text-on-surface-variant leading-relaxed">
                Sejak berdirinya pada tahun 1984, Desa Purwodadi terus berkembang menjadi desa yang modern dengan tetap mempertahankan nilai-nilai kearifan lokal. Pembangunan infrastruktur, peningkatan kualitas pelayanan publik, dan pengembangan potensi ekonomi masyarakat menjadi fokus utama dalam perjalanan desa menuju kemajuan.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {VILLAGE_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-outline-variant bg-surface p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
                  >
                    <p className="font-display text-title-lg tabular-nums text-primary">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-label text-label-sm text-outline">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="border-y border-outline-variant bg-surface-subtle py-8 sm:py-10 lg:py-12">
        <div className="container-desa">
          <div className="mb-8 text-center">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Visi & Misi Desa
            </h2>
            <p className="mt-3 font-body text-body-lg text-on-surface-variant">
              Arah pembangunan dan komitmen pelayanan Desa Purwodadi periode 2024 – 2030
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="local-grid-light rounded-xl border border-gold-accent/35 bg-primary p-8 text-on-primary shadow-soft transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:border-gold-accent hover:shadow-elevated">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/15 text-gold-soft transition-all duration-300 hover:scale-110 hover:rotate-6">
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

            <div className="rounded-xl border border-outline-variant bg-surface p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:border-primary hover:shadow-elevated">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-mint-soft text-primary transition-all duration-300 hover:scale-110 hover:rotate-6">
                  <Icon name="target" size={20} />
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Misi Strategis
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {MISSIONS.map((mission, idx) => (
                  <li key={mission} className="flex items-start gap-3 transition-all duration-300 hover:translate-x-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-accent bg-gold-soft font-label text-label-md font-semibold tabular-nums text-on-gold-accent transition-all duration-300 hover:scale-125 hover:rotate-12 hover:shadow-sm">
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
          <div className="mb-8 text-center">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Tahapan Pertumbuhan Desa
            </h2>
            <p className="mt-3 font-body text-body-lg text-on-surface-variant">
              Jejak perkembangan dan pencapaian penting dalam perjalanan Desa Purwodadi
            </p>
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
