"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, VILLAGE_INFO } from "@/lib/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { Icon } from "@/components/Icons";

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline-variant bg-surface/95 backdrop-blur-md">
      {/* Subtle Forest Green & Gold Accent Top Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-gold-accent to-primary" />

      <div className="container-desa">
        <div className="flex h-[80px] items-center justify-between gap-6">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent"
          >
            <BrandLogo />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-[19px] font-bold tracking-tight text-primary">
                {VILLAGE_INFO.name}
              </span>
              <span className="font-label text-label-md text-outline">
                {VILLAGE_INFO.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-2 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-md px-4 py-2.5 font-label text-base font-medium transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent ${
                    active
                      ? "bg-mint-soft text-primary scale-105 shadow-sm"
                      : "text-on-surface-variant hover:bg-surface-subtle hover:text-primary hover:scale-110 hover:-translate-y-0.5 hover:shadow-sm active:scale-95 active:translate-y-0"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-gold-accent animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link href="/kontak" className="btn-primary whitespace-nowrap px-5 py-2.5 transition-all duration-300 hover:scale-110 hover:shadow-elevated active:scale-95">
              <Icon name="fileText" size={16} />
              <span>Hubungi Desa</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="btn-icon transition-all duration-300 hover:scale-110 hover:rotate-90 active:scale-90 lg:hidden"
          >
            <Icon name={isMobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-outline-variant bg-surface shadow-elevated lg:hidden"
        >
          <nav
            aria-label="Navigasi seluler"
            className="container-desa flex flex-col gap-1 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-4 py-3.5 font-label text-base font-medium transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent ${
                    active
                      ? "border-l-4 border-gold-accent bg-mint-soft text-primary scale-105 shadow-sm"
                      : "text-on-surface-variant hover:bg-surface-subtle hover:text-primary hover:translate-x-2 active:scale-95"
                  }`}
                >
                  <Icon
                    name={item.icon}
                    size={20}
                    className={`transition-all duration-300 ${active ? "text-primary scale-110" : "text-outline"}`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="mt-3 border-t border-outline-variant pt-4">
              <Link
                href="/kontak"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary w-full transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <Icon name="fileText" size={16} />
                <span>Hubungi Desa</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
