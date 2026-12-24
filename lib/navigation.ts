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
  district: "Kecamatan Tepus, Kabupaten Gunungkidul",
  province: "Daerah Istimewa Yogyakarta",
  address: "Purwodadi, Kec. Tepus, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta",
  hours: "Senin – Jumat, 08.00 – 15.00 WIB",
  phone: "(0274) 555-0148",
  email: "pelayanan@desapurwodadi.desa.id",
  whatsapp: "+62 812-3456-7890",
  coordinates: "-8.1537, 110.6481",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63098.89576165891!2d110.6017857!3d-8.1537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7bba3c7e1e1e1f%3A0x1e1e1e1e1e1e1e1e!2sPurwodadi%2C%20Tepus%2C%20Gunungkidul%20Regency%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid",
} as const;
