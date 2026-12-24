---
name: "Desa Purwodadi — Modern Green Civic"
description: "Sistem desain modern, bersih, dan ramah warga bernuansa hijau segar untuk portal resmi pemerintah desa."
---

## Overview

Portal **Desa Purwodadi** mengusung karakter **Modern Green Civic**: bersih, modern, hangat, dan inklusif bagi seluruh lapisan warga maupun pengunjung luar daerah. Palet hijau tua yang berwibawa dipadukan dengan hijau muda yang menenangkan serta aksen emas yang elegan, menciptakan rasa percaya, keterbukaan informasi publik, dan kedekatan dengan lingkungan lokal.

Pendekatan visual memadukan **Minimalism** (ruang lega, hirarki tipografi yang jelas, kartu membulat yang lembut) dengan sentuhan **Local Accent** berupa pola garis geometris tipis pada area hero dan footer tanpa mengganggu keterbacaan konten.

## Colors

Warna utama mempertahankan palet yang diminta secara persis: hijau tua (`#0B5D3B`) sebagai jangkar identitas dan aksi utama, hijau muda (`#E6F4EC`) untuk permukaan lembut dan kontainer sorotan, serta aksen emas (`#C9A24B`) untuk penanda utama, garis aksen halus, dan lencana khusus.

- **Primary (`#0B5D3B`):** Warna utama untuk tombol primer, header/footer berwibawa, dan tautan aktif, dipasangkan dengan teks putih (`#FFFFFF`).
- **Secondary / Mint Soft (`#E6F4EC`):** Permukaan lembut untuk kartu statistik, sorotan layanan, dan latar belakang seksi alternatif.
- **Gold Accent (`#C9A24B`):** Digunakan secara hemat sebagai aksen bingkai, ikon sorotan, dan lencana; untuk teks bernuansa emas di atas latar terang digunakan `gold-text` (`#795902`) agar memenuhi standar kontras WCAG AA.

```yaml
colors:
  primary: "#0B5D3B"
  on-primary: "#FFFFFF"
  primary-hover: "#003921"
  primary-container: "#E6F4EC"
  on-primary-container: "#002111"
  forest-green: "#0B5D3B"
  mint-soft: "#E6F4EC"
  gold-accent: "#C9A24B"
  on-gold-accent: "#261A00"
  gold-text: "#795902"
  gold-soft: "#FFEFD4"
  surface: "#FFFFFF"
  surface-subtle: "#F4FFF8"
  surface-container-low: "#F4FFF7"
  surface-container: "#E6F4EC"
  on-surface: "#101E18"
  on-surface-variant: "#3B4A42"
  outline: "#526259"
  outline-variant: "#D5E7DC"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

Tipografi menggunakan **Poppins** untuk seluruh judul (`headline`, `display`, `title`) guna menghadirkan kesan modern, bersahabat, dan tegas, serta **Inter** untuk seluruh teks isi, navigasi, dan label (`body`, `label`) agar sangat nyaman dibaca di layar desktop.

Setiap ikon antarmuka menggunakan **Material Symbols Outlined** bergaya garis (*outline*) yang seragam untuk menjaga kesan ringan dan bersih.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Poppins"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
```

## Layout & Spacing

Tata letak desktop menggunakan **Fixed-Max-Width Grid** (`1200px` maksimal dengan margin samping lega) berbasis CSS Grid 12 kolom dan skala spasi kelipatan `4px` / `8px`. Ruang lega (*whitespace*) menjadi pemisah utama antar-seksi (`64px`–`80px`) agar halaman terasa lapang, terstruktur, dan mudah dipindai oleh warga.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 32px
```

## Elevation & Depth

Hierarki visual mengandalkan permukaan putih bersih (`surface`) dengan ruang lega, bayangan ambient lembut (`shadow-sm`, `shadow-md`, `shadow-lg`) pada kartu dan bilah ringkasan mengambang, serta garis batas tipis ber-kontras rendah (`outline-variant`). Area hero dan banner menggunakan gradasi hijau muda (`#E6F4EC`) yang terang di sisi teks dan foto cerah di sisi kanan, sementara footer menggunakan permukaan terang yang bersih dengan bilah ajakan berwarna hijau tua (`#0B5D3B`).

## Shapes

Seluruh elemen antarmuka menggunakan sudut membulat (*rounded*) yang ramah dan modern. Kartu konten menggunakan radius `lg` (`16px`) hingga `xl` (`24px`), tombol menggunakan radius `md` (`12px`) atau `full` untuk pil/lencana, dan gambar di dalam kartu mengikuti radius yang selaras (`inner ≈ outer - padding`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Animasi bersifat tenang, cepat, dan fungsional. Perubahan status tombol dan hover kartu merespons dalam `150ms` dengan kurva `ease-out`, hanya menganimasikan warna, opasitas, atau transformasi ringan (`translateY`). Tidak ada animasi berulang yang mengganggu.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Bahasa antarmuka menggunakan **Bahasa Indonesia** yang sopan, hangat, inklusif, dan lugas (ramah warga).
- **Sapaan & Nada:** Mengawali sambutan dengan sapaan netral dan hangat (*"Selamat Datang di Desa Purwodadi"*), menggunakan kalimat aktif dan jelas untuk layanan publik.
- **Label Aksi:** Menggunakan frasa kata kerja atau tujuan yang jelas (*"Jelajahi Profil Desa"*, *"Akses Layanan Warga"*, *"Ajukan Surat"*), bukan kata generik seperti *"Klik di sini"*.
- **Format Angka & Tanggal:** Angka statistik menggunakan pemisah ribuan titik (`12.450 Jiwa`, `3.680 KK`, `14,8 km²`), dan tanggal menggunakan format Indonesia lengkap (`15 Desember 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`