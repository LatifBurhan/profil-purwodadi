interface BrandLogoProps {
  size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const dimension = size === "sm" ? "h-9 w-9" : "h-11 w-11";

  return (
    <span
      className={`inline-flex ${dimension} shrink-0 items-center justify-center rounded-md bg-primary text-on-primary shadow-sm ring-1 ring-gold-accent/50`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className={size === "sm" ? "h-5 w-5" : "h-6 w-6"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Clean modern civic emblem: green hills & geometric P monogram with gold horizon */}
        <rect x="4" y="4" width="24" height="24" rx="5" stroke="#C9A24B" strokeWidth="1.4" />
        <path
          d="M11 21V11H16.2C18.5 11 20 12.4 20 14.4C20 16.4 18.5 17.8 16.2 17.8H11"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 23.2H22.5"
          stroke="#C9A24B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
