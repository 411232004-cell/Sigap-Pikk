"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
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

// Item menu radial mobile — ikon + label (semua halaman, termasuk Pokja & admin)
const RADIAL_ITEMS = [
  { href: "/", icon: "🏠", label: "Beranda" },
  { href: "/profil", icon: "👥", label: "Profil" },
  { href: "/kegiatan", icon: "📅", label: "Kegiatan" },
  { href: "/konseling", icon: "💗", label: "PIK Care" },
  { href: "/data", icon: "🏆", label: "Prestasi" },
  { href: "/berita", icon: "📰", label: "SIGAP PIK" },
  { href: "/galeri", icon: "🖼️", label: "Galeri" },
  { href: "/kontak", icon: "💬", label: "Helpdesk" },
  ...POKJA_ITEMS.map((p) => ({ href: p.href, icon: "📌", label: p.label })),
];

export default function Navbar() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const pokjaActive = pathname.startsWith("/pokja");

  const radialItems = [
    ...RADIAL_ITEMS,
    isAdmin
      ? { href: "/admin", icon: "⚙️", label: "Dashboard" }
      : { href: "/admin", icon: "🔒", label: "Admin" },
  ];

  // Tutup menu saat pindah halaman & saat resize ke desktop
  useEffect(() => {
    setMobileOpen(false);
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

  // Radius kipas mengikuti lebar layar (aman di ponsel kecil)
  const vw = typeof window === "undefined" ? 400 : window.innerWidth;
  const radius = Math.max(112, Math.min(148, vw * 0.38));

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
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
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

      {/* Menu radial — item terkipas membentuk lingkaran di tengah layar */}
      {mobileOpen && (
        <div
          className="radial-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          onClick={() => setMobileOpen(false)}
        >
          <div className="radial-center">
            <button
              type="button"
              className="radial-close"
              aria-label="Tutup menu"
              onClick={() => setMobileOpen(false)}
            >
              ✕
            </button>
            {radialItems.map((item, i) => {
              const angle = (i * 360) / radialItems.length - 90; // mulai dari atas
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`radial-item ${isActive(item.href) ? "active" : ""}`}
                  style={
                    {
                      "--tx": `${x.toFixed(1)}px`,
                      "--ty": `${y.toFixed(1)}px`,
                      animationDelay: `${i * 35}ms`,
                    } as CSSProperties
                  }
                >
                  <span className="radial-icon">{item.icon}</span>
                  <span className="radial-label">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
