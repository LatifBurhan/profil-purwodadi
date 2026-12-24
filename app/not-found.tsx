import Link from "next/link";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="local-grid-bg py-section-lg">
      <div className="container-desa">
        <div className="mx-auto max-w-xl rounded-xl border border-outline-variant bg-surface p-8 text-center shadow-soft sm:p-10">
          <span className="badge-mint mb-4">Halaman Belum Tersedia</span>
          <h1 className="font-display text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            404 — Halaman Tidak Ditemukan
          </h1>
          <p className="mt-3 font-body text-body-md text-on-surface-variant">
            Halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Silakan kembali
            ke Beranda Desa Purwodadi.
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/" className="btn-primary">
              <Icon name="home" size={18} />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
