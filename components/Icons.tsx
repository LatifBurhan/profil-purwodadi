import type { SVGProps } from "react";

export type IconName =
  | "home"
  | "building"
  | "leaf"
  | "mountain"
  | "users"
  | "phone"
  | "mail"
  | "mapPin"
  | "clock"
  | "arrowRight"
  | "arrowUpRight"
  | "chevronRight"
  | "fileText"
  | "idCard"
  | "store"
  | "megaphone"
  | "checkCircle"
  | "shieldCheck"
  | "globe"
  | "map"
  | "menu"
  | "close"
  | "compass"
  | "briefcase"
  | "trendingUp"
  | "calendar"
  | "award"
  | "layers"
  | "messageSquare"
  | "send"
  | "sparkles"
  | "navigation"
  | "info"
  | "landmark"
  | "target"
  | "eye";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className = "", ...props }: IconProps) {
  const baseProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: `shrink-0 ${className}`,
    ...props,
  };

  switch (name) {
    case "home":
      return (
        <svg {...baseProps}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V9.5" />
        </svg>
      );
    case "building":
    case "landmark":
      return (
        <svg {...baseProps}>
          <path d="M3 21h18" />
          <path d="M5 21V10l7-5 7 5v11" />
          <path d="M9 21v-4h6v4" />
          <path d="M9 12h.01M15 12h.01M12 12h.01" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...baseProps}>
          <path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "mountain":
      return (
        <svg {...baseProps}>
          <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
          <path d="M4.14 15.08L8 11l3 3" />
        </svg>
      );
    case "users":
      return (
        <svg {...baseProps}>
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 00-3-3.87" />
          <path d="M16 3.13a4 4 0 010 7.75" />
        </svg>
      );
    case "phone":
      return (
        <svg {...baseProps}>
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...baseProps}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M22 7l-10 6L2 7" />
        </svg>
      );
    case "mapPin":
      return (
        <svg {...baseProps}>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "clock":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "arrowRight":
      return (
        <svg {...baseProps}>
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );
    case "arrowUpRight":
      return (
        <svg {...baseProps}>
          <path d="M7 17L17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case "chevronRight":
      return (
        <svg {...baseProps}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      );
    case "fileText":
      return (
        <svg {...baseProps}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h6M8 9h2" />
        </svg>
      );
    case "idCard":
      return (
        <svg {...baseProps}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <circle cx="8.5" cy="11.5" r="2" />
          <path d="M5.5 16c.8-1.4 1.8-2 3-2s2.2.6 3 2" />
          <path d="M14 10h4M14 14h3" />
        </svg>
      );
    case "store":
      return (
        <svg {...baseProps}>
          <path d="M3 9l1.5-5h15L21 9" />
          <path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
          <path d="M5 12v8a1 1 0 001 1h12a1 1 0 001-1v-8" />
          <path d="M10 21v-5h4v5" />
        </svg>
      );
    case "megaphone":
      return (
        <svg {...baseProps}>
          <path d="M3 11l14-5v12L3 13v-2z" />
          <path d="M11.6 16.8a3 3 0 11-5.8-1.6" />
          <path d="M21 9v6" />
        </svg>
      );
    case "checkCircle":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "shieldCheck":
      return (
        <svg {...baseProps}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "globe":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      );
    case "map":
      return (
        <svg {...baseProps}>
          <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z" />
          <path d="M9 3v15M15 6v15" />
        </svg>
      );
    case "menu":
      return (
        <svg {...baseProps}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...baseProps}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      );
    case "compass":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...baseProps}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
          <path d="M3 13h18" />
        </svg>
      );
    case "trendingUp":
      return (
        <svg {...baseProps}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...baseProps}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case "award":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
        </svg>
      );
    case "layers":
      return (
        <svg {...baseProps}>
          <path d="M12 2l9 5-9 5-9-5 9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 17l9 5 9-5" />
        </svg>
      );
    case "messageSquare":
      return (
        <svg {...baseProps}>
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      );
    case "send":
      return (
        <svg {...baseProps}>
          <path d="M22 2L11 13" />
          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...baseProps}>
          <path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
        </svg>
      );
    case "navigation":
      return (
        <svg {...baseProps}>
          <polygon points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
      );
    case "info":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      );
    case "target":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case "eye":
      return (
        <svg {...baseProps}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}
