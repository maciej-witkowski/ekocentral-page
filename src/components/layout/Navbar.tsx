"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { directions, salesPhone } from "@/lib/contact";
import { ChevronDown, Menu, X, Phone, MapPin } from "lucide-react";
import navigation from "@/data/navigation.json";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useTheme } from "@/components/shared/ThemeProvider";

interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navItems: NavItem[] = navigation;

  return (
    <nav
      className={`transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-navy-900 shadow-lg shadow-black/20"
            : "bg-white shadow-lg shadow-navy-900/5"
          : theme === "dark"
          ? "bg-navy-900"
          : "bg-white"
      }`}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        {/* Logo — EkoCentral + SBS */}
        <Link href="/" onClick={() => setMobileOpen(false)} className="flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <Image
              src={theme === "dark" ? "/images/logo-dark.png" : "/images/logo.png"}
              alt="EKOCENTRAL - Hurtownia instalacyjna"
              width={240}
              height={56}
              className="h-8 min-[390px]:h-10 sm:h-12 w-auto"
              priority
            />
            <div className="h-8 w-px bg-border" />
            <Image
              src="/images/logo-sbs.jpg"
              alt="Grupa SBS"
              width={80}
              height={36}
              className="h-6 min-[390px]:h-8 sm:h-9 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.path}
              className="relative group"
              onMouseEnter={() =>
                item.children && setOpenDropdown(item.path)
              }
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={item.path}
                className="flex items-center gap-1 px-4 py-2 text-[15px] font-medium text-text-secondary hover:text-mint-500 transition-colors rounded-lg hover:bg-surface"
              >
                {item.label}
                {item.children && (
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {/* Dropdown */}
              {item.children && openDropdown === item.path && (
                <div className="absolute top-full left-0 pt-2 min-w-[280px]">
                  <div className="bg-surface-elevated rounded-xl shadow-xl shadow-navy-900/10 dark:shadow-black/30 border border-border overflow-hidden py-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        href={child.path}
                        className="block px-5 py-2.5 text-sm text-text-secondary hover:text-mint-500 hover:bg-surface transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA + Theme Toggle (after Kontakt on desktop) + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/kontakt"
            className="hidden lg:inline-flex items-center px-6 py-2.5 bg-mint-500 text-navy-900 font-semibold text-sm rounded-lg hover:bg-mint-400 transition-all hover:shadow-lg hover:shadow-mint-500/25"
          >
            Kontakt
          </Link>

          {/* Theme toggle: visible on mobile always, on desktop only when scrolled (TopBar hidden) */}
          <div className="lg:hidden">
            <ThemeToggle variant="navbar" />
          </div>
          <div className={`hidden transition-opacity duration-300 ${scrolled ? "lg:block opacity-100" : "lg:hidden opacity-0"}`}>
            <ThemeToggle variant="navbar" />
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu" aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`fixed inset-0 ${scrolled ? "top-16" : "top-20"} z-40 bg-background lg:hidden overflow-y-auto`}>
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.path}>
                <div className="flex items-center border-b border-border">
                  <Link href={item.path} onClick={() => setMobileOpen(false)}
                    className="flex-1 py-3 text-foreground font-medium">
                    {item.label}
                  </Link>
                  {item.children && (
                    <button aria-label="Kategorie oferty" aria-expanded={openDropdown === item.path}
                      className="p-3" onClick={() => setOpenDropdown(openDropdown === item.path ? null : item.path)}>
                      <ChevronDown className={openDropdown === item.path ? "rotate-180" : ""} />
                    </button>
                  )}
                </div>
                {item.children && openDropdown === item.path && (
                  <div className="pl-4 space-y-1 pb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        href={child.path}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-text-secondary hover:text-mint-500 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                href="/kontakt"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-6 py-3 bg-mint-500 text-navy-900 font-semibold rounded-lg"
              >
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      )}
      {scrolled && !mobileOpen && (
        <div className="fixed bottom-0 inset-x-0 lg:hidden grid grid-cols-2 text-sm font-semibold bg-navy-900 text-white pb-[env(safe-area-inset-bottom)]">
          <a href={salesPhone} className="flex items-center justify-center gap-2 bg-mint-500 text-navy-900 py-3.5">
            <Phone size={17} /> Zadzwoń
          </a>
          <a href={directions} className="flex items-center justify-center gap-2 py-3.5">
            <MapPin size={17} /> Wyznacz trasę
          </a>
        </div>
      )}
    </nav>
  );
}
