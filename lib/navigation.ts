import type { IconName } from "@/components/Icons";

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/", icon: "home" },
  { label: "Profil Desa", href: "/profil-desa", icon: "landmark" },
  { label: "Potensi Desa", href: "/potensi-desa", icon: "leaf" },
  { label: "Wisata", href: "/wisata", icon: "mountain" },
  { label: "Struktur", href: "/struktur-pemerintahan", icon: "users" },
  { label: "Kontak", href: "/kontak", icon: "phone" },
];

export const VILLAGE_INFO = {
  name: "Desa Purwodadi",
  tagline: "Portal Resmi Pemerintah Desa",
  district: "Kecamatan Sejahtera, Kabupaten Harapan",
  address: "Jl. Raya Purwodadi No. 1, Balai Desa Purwodadi",
  hours: "Senin – Jumat, 08.00 – 15.00 WIB",
  phone: "(021) 555-0148",
  email: "pelayanan@desapurwodadi.desa.id",
  whatsapp: "+62 812-3456-7890",
  coordinates: "-6.9175, 107.6191",
} as const;
