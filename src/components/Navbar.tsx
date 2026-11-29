"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/lib/auth";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/konseling", label: "PIK Care" },
  { href: "/data", label: "Prestasi PKK" },
  { href: "/berita", label: "SIGAP PIK" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Helpdesk" },
];

const POKJA_ITEMS = [
  { href: "/pokja/1", label: "Pokja I" },
  { href: "/pokja/2", label: "Pokja II" },
  { href: "/pokja/3", label: "Pokja III" },
  { href: "/pokja/4", label: "Pokja IV" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pokjaOpen, setPokjaOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const pokjaActive = pathname.startsWith("/pokja");

  // Tutup menu saat pindah halaman & saat resize ke desktop
  useEffect(() => {
    setMobileOpen(false);
    setPokjaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          <img src="/images/logo-pkk.png" alt="Logo PKK" />
          <span>PIK PKK</span>
        </Link>

        {/* Menu desktop */}
        <div className="desktop-menu">
          {NAV_ITEMS.slice(0, 3).map((item) => (
            <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? "active" : ""}`}>
              {item.label}
            </Link>
          ))}

          {/* Dropdown Pokja (desktop) */}
          <div className="dropdown">
            <button type="button" className={`nav-link ${pokjaActive ? "active" : ""}`} aria-haspopup="true">
              Pokja ▾
            </button>
            <div className="dropdown-panel">
              {POKJA_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`dropdown-link ${isActive(item.href) ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {NAV_ITEMS.slice(3).map((item) => (
            <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? "active" : ""}`}>
              {item.label}
            </Link>
          ))}

          <ThemeToggle className="ml-2" />
          <Link
            href="/admin"
            className="nav-link text-lg px-3"
            title={isAdmin ? "Dashboard admin" : "Login admin"}
            aria-label="Admin"
          >
            {isAdmin ? "⚙️" : "🔒"}
          </Link>
        </div>

        {/* Tombol menu mobile (3D) */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="mobile-menu-button btn-3d w-11 h-11"
            aria-label="Buka menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <div className={`menu-icon ${mobileOpen ? "open" : ""}`}>
              <span className="menu-line menu-line-1" />
              <span className="menu-line menu-line-2" />
              <span className="menu-line menu-line-3" />
            </div>
          </button>
        </div>
      </div>

      {/* Panel menu mobile */}
      <div className={`mobile-menu ${mobileOpen ? "show" : ""}`}>
        <div className="mobile-menu-container">
          {NAV_ITEMS.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${isActive(item.href) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className="mobile-dropdown-btn"
            aria-expanded={pokjaOpen}
            onClick={() => setPokjaOpen((v) => !v)}
          >
            <span>Pokja</span>
            <svg
              className={`w-4 h-4 transition-transform ${pokjaOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className={`mobile-dropdown-panel ${pokjaOpen ? "open" : ""}`}>
            {POKJA_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </div>

          {NAV_ITEMS.slice(3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${isActive(item.href) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/admin" className="mobile-nav-link">
            {isAdmin ? "⚙ Dashboard Admin" : "🔒 Login Admin"}
          </Link>
        </div>
      </div>
    </nav>
  );
}
