import { Icon, type IconName } from "@/components/Icons";

type VisualVariant = "hero" | "agriculture" | "tourism" | "umkm" | "leader" | "civic";

interface CivicVisualProps {
  variant: VisualVariant;
  caption?: string;
  aspectClassName?: string;
  className?: string;
}

const VARIANT_META: Record<
  VisualVariant,
  { tag: string; icon: IconName; bgClass: string }
> = {
  hero: {
    tag: "Panorama Desa & Balai Purwodadi",
    icon: "landmark",
    bgClass: "from-[#0B5D3B] via-[#0E6E47] to-[#134E3A]",
  },
  agriculture: {
    tag: "Pertanian Organik 620 Ha",
    icon: "leaf",
    bgClass: "from-[#0B5D3B] via-[#12734B] to-[#1E6B47]",
  },
  tourism: {
    tag: "Agrowisata Lembah Hijau",
    icon: "mountain",
    bgClass: "from-[#09472E] via-[#0B5D3B] to-[#1F6E51]",
  },
  umkm: {
    tag: "Sentra Kriya & Produk Lokal",
    icon: "store",
    bgClass: "from-[#10261D] via-[#0B5D3B] to-[#194A35]",
  },
  leader: {
    tag: "Hendra Wijaya, S.Sos.",
    icon: "users",
    bgClass: "from-mint-soft via-surface-subtle to-surface",
  },
  civic: {
    tag: "Balai Desa Purwodadi",
    icon: "building",
    bgClass: "from-[#0B5D3B] via-[#09472E] to-[#0B5D3B]",
  },
};

export function CivicVisual({
  variant,
  caption,
  aspectClassName = "aspect-[16/10]",
  className = "",
}: CivicVisualProps) {
  const meta = VARIANT_META[variant];

  if (variant === "leader") {
    return (
      <div
        role="img"
        aria-label={caption || "Kepala Desa Purwodadi — Hendra Wijaya, S.Sos."}
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-lg border border-outline-variant bg-gradient-to-br ${meta.bgClass} p-6 ${aspectClassName} ${className}`}
      >
        <div className="local-dots-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="badge-mint border border-outline-variant bg-surface/90">
            Pimpinan Desa
          </span>
          <span className="font-label text-label-md tabular-nums text-outline">
            2024 – 2030
          </span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-4">
          <div className="flex h-28 w-28 items-center justify-center rounded-xl bg-primary text-on-primary shadow-elevated ring-2 ring-gold-accent/50 sm:h-32 sm:w-32">
            <span className="font-display text-display-lg-mobile font-bold tracking-tight">
              HW
            </span>
          </div>
          <p className="mt-5 font-title text-title-lg text-on-surface">
            Hendra Wijaya, S.Sos.
          </p>
          <p className="mt-0.5 font-label text-label-md text-outline">
            Kepala Desa Purwodadi
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface/90 px-4 py-2.5 backdrop-blur-sm">
          <Icon name="shieldCheck" size={16} className="text-primary" />
          <span className="font-label text-label-md text-on-surface-variant">
            Komitmen Layanan Publik Terbuka
          </span>
        </div>
      </div>
    );
  }

  // Hero variant with background image
  if (variant === "hero") {
    return (
      <div
        role="img"
        aria-label={caption || meta.tag}
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-lg ${aspectClassName} ${className}`}
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1593526613712-7b4b9a707330?w=1200&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay untuk membuat teks terbaca */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

        {/* Top Pill */}
        <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-accent/45 bg-black/30 px-3 py-1 font-label text-label-sm text-gold-soft backdrop-blur-md">
            <Icon name={meta.icon} size={13} />
            {caption || meta.tag}
          </span>
        </div>

        {/* Bottom Summary Strip */}
        <div className="relative z-10 mt-auto grid grid-cols-3 gap-2 border-t border-white/20 bg-black/40 p-4 backdrop-blur-md">
          <div>
            <p className="font-display text-title-lg tabular-nums text-white">4 Dusun</p>
            <p className="font-label text-label-md text-mint-soft/90">Wilayah Aktif</p>
          </div>
          <div>
            <p className="font-display text-title-lg tabular-nums text-gold-soft">
              145+
            </p>
            <p className="font-label text-label-md text-mint-soft/90">Unit UMKM</p>
          </div>
          <div>
            <p className="font-display text-title-lg tabular-nums text-white">1 Hari</p>
            <p className="font-label text-label-md text-mint-soft/90">Estimasi Surat</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={caption || meta.tag}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br ${meta.bgClass} ${aspectClassName} ${className}`}
    >
      <div className="local-grid-light pointer-events-none absolute inset-0 opacity-75" />

      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {variant === "hero" && (
          <>
            <circle cx="515" cy="95" r="88" fill="rgba(201, 162, 75, 0.16)" />
            <circle cx="515" cy="95" r="46" fill="rgba(255, 239, 212, 0.14)" />
            <path
              d="M0 295 Q160 220 340 275 T640 235 L640 400 L0 400 Z"
              fill="rgba(230, 244, 236, 0.10)"
            />
            <path
              d="M0 325 Q200 265 400 310 T640 275 L640 400 L0 400 Z"
              fill="rgba(201, 162, 75, 0.14)"
            />
            {/* Modern tropical village hall silhouette */}
            <g stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="rgba(0,33,17,0.45)">
              <rect x="208" y="210" width="224" height="82" rx="4" />
              <path d="M188 210 L320 156 L452 210 Z" fill="rgba(255,255,255,0.14)" />
              <rect x="240" y="232" width="34" height="60" rx="2" fill="rgba(201,162,75,0.28)" />
              <rect x="303" y="232" width="34" height="60" rx="2" fill="rgba(255,255,255,0.2)" />
              <rect x="366" y="232" width="34" height="60" rx="2" fill="rgba(201,162,75,0.28)" />
            </g>
            <path
              d="M0 355 Q180 318 360 348 T640 322"
              stroke="rgba(255,255,255,0.26)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M0 375 Q220 346 420 368 T640 352"
              stroke="rgba(201,162,75,0.3)"
              strokeWidth="1.2"
              fill="none"
            />
          </>
        )}

        {variant === "agriculture" && (
          <>
            <circle cx="110" cy="80" r="64" fill="rgba(201, 162, 75, 0.16)" />
            {[210, 240, 270, 300, 330, 360].map((y, idx) => (
              <path
                key={y}
                d={`M0 ${y} Q160 ${y - 36 + idx * 4} 340 ${y + 10} T640 ${y - 24} L640 400 L0 400 Z`}
                fill={`rgba(230, 244, 236, ${0.05 + idx * 0.025})`}
                stroke={idx % 2 === 0 ? "rgba(255,255,255,0.26)" : "rgba(201,162,75,0.3)"}
                strokeWidth="1"
              />
            ))}
          </>
        )}

        {variant === "tourism" && (
          <>
            <circle cx="480" cy="88" r="56" fill="rgba(201, 162, 75, 0.2)" />
            <path
              d="M0 300 L140 185 L275 268 L415 155 L560 250 L640 205 L640 400 L0 400 Z"
              fill="rgba(255, 255, 255, 0.09)"
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M0 340 L185 245 L340 315 L510 218 L640 295 L640 400 L0 400 Z"
              fill="rgba(201, 162, 75, 0.14)"
            />
            <path
              d="M280 400 C300 345 345 320 385 290 C425 260 445 235 452 215"
              stroke="rgba(255,239,212,0.55)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
            />
          </>
        )}

        {variant === "umkm" && (
          <>
            <rect
              x="360"
              y="72"
              width="180"
              height="220"
              rx="16"
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(255,255,255,0.22)"
            />
            <rect
              x="290"
              y="130"
              width="160"
              height="185"
              rx="14"
              fill="rgba(201,162,75,0.14)"
              stroke="rgba(255,239,212,0.35)"
            />
            <circle cx="495" cy="128" r="32" fill="rgba(201,162,75,0.25)" />
            <path d="M0 340 H640" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <rect
              x="85"
              y="210"
              width="150"
              height="130"
              rx="12"
              fill="rgba(230,244,236,0.1)"
              stroke="rgba(255,255,255,0.26)"
            />
          </>
        )}

        {variant === "civic" && (
          <>
            <path d="M80 320 H560" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <rect
              x="160"
              y="150"
              width="320"
              height="170"
              rx="6"
              fill="rgba(255,255,255,0.09)"
              stroke="rgba(255,255,255,0.32)"
            />
            <rect x="200" y="190" width="56" height="90" rx="4" fill="rgba(201,162,75,0.24)" />
            <rect x="292" y="190" width="56" height="130" rx="4" fill="rgba(255,255,255,0.18)" />
            <rect x="384" y="190" width="56" height="90" rx="4" fill="rgba(201,162,75,0.24)" />
          </>
        )}
      </svg>

      {/* Top Pill */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-accent/45 bg-black/20 px-3 py-1 font-label text-label-sm text-gold-soft backdrop-blur-md">
          <Icon name={meta.icon} size={13} />
          {caption || meta.tag}
        </span>
      </div>

      {/* Bottom Summary Strip on Hero */}
      {variant === "hero" && (
        <div className="relative z-10 mt-auto grid grid-cols-3 gap-2 border-t border-white/15 bg-black/25 p-4 backdrop-blur-md">
          <div>
            <p className="font-display text-title-lg tabular-nums text-white">4 Dusun</p>
            <p className="font-label text-label-md text-mint-soft/85">Wilayah Aktif</p>
          </div>
          <div>
            <p className="font-display text-title-lg tabular-nums text-gold-soft">
              145+
            </p>
            <p className="font-label text-label-md text-mint-soft/85">Unit UMKM</p>
          </div>
          <div>
            <p className="font-display text-title-lg tabular-nums text-white">1 Hari</p>
            <p className="font-label text-label-md text-mint-soft/85">Estimasi Surat</p>
          </div>
        </div>
      )}
    </div>
  );
}
