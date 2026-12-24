import { Icon, type IconName } from "@/components/Icons";

interface ImagePlaceholderProps {
  label: string;
  sublabel?: string;
  icon?: IconName;
  aspectClassName?: string;
  className?: string;
}

export function ImagePlaceholder({
  label,
  sublabel = "Dokumentasi Desa Purwodadi",
  icon = "building",
  aspectClassName = "aspect-[16/10]",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${label} — ${sublabel}`}
      className={`local-dots-bg relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-outline-variant bg-gradient-to-br from-mint-soft via-surface-subtle to-mint-soft p-6 text-center ${aspectClassName} ${className}`}
    >
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary shadow-sm">
          <Icon name={icon} size={22} />
        </span>
        <p className="font-title text-title-md text-on-primary-container">{label}</p>
        <p className="font-label text-label-md text-outline">{sublabel}</p>
      </div>
    </div>
  );
}
