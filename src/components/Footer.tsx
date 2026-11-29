"use client";

import { usePathname } from "next/navigation";

// Footer situs — varian sosial untuk halaman SIGAP PIK, default untuk lainnya
export default function Footer() {
  const pathname = usePathname();
  const social = pathname.startsWith("/berita");

  if (social) {
    return (
      <footer className="bg-pink-600 text-white py-6 mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm md:text-base">&copy; {new Date().getFullYear()} PIK PKK | Pemberdayaan dan Kesejahteraan Keluarga</p>
            </div>
            <div className="flex space-x-4">
              {[
                { icon: "fab fa-facebook-f", label: "Facebook" },
                { icon: "fab fa-instagram", label: "Instagram" },
                { icon: "fab fa-youtube", label: "YouTube" },
              ].map((s) => (
                <a key={s.label} href="#" className="text-white hover:text-pink-100 transition-colors duration-200" aria-label={s.label}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-pink-600 text-white text-center py-4 mt-10">
      <p>&copy; {new Date().getFullYear()} PIK PKK | Pemberdayaan dan Kesejahteraan Keluarga</p>
    </footer>
  );
}
