import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { buildWhatsappUrl, hotelConfig } from '../config/hotelConfig';

const navItems = [
  { label: 'Habitaciones', href: '#habitaciones' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildWhatsappUrl();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F7F5]/95 backdrop-blur-md border-b border-[#DED9CE]">
      {/* Compact single-line top bar */}
      <div className="bg-[#EAE4D7]/75 border-b border-[#DED9CE]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8 text-[11px] sm:text-xs font-medium text-[#16181D]/85">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin size={12} strokeWidth={1.8} className="shrink-0 text-[#1F4E5F]" aria-hidden="true" />
            <span className="truncate tracking-wide">{hotelConfig.topBarLocation}</span>
          </div>
          <a
            href={hotelConfig.contact.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#16181D] hover:text-[#1F4E5F] transition-colors"
          >
            <Phone size={12} strokeWidth={1.8} className="text-[#1F4E5F]" aria-hidden="true" />
            <span>{hotelConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group inline-flex items-center gap-2.5 text-[#16181D]"
          aria-label="Hotel DYD — Inicio"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F4E5F] text-[#F7F7F5] transition-colors duration-200 group-hover:bg-[#163844]"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 5.5H10.5C13.8137 5.5 16.5 8.18629 16.5 11.5C16.5 14.8137 13.8137 17.5 10.5 17.5H5V5.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M9.5 9.5H14.5C17.2614 9.5 19.5 11.7386 19.5 14.5V18.5H9.5V9.5Z"
                stroke="#EAE4D7"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[15px] sm:text-base font-bold tracking-[0.06em] leading-none text-[#16181D]">
              {hotelConfig.name}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#525866]">
              Necochea
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#16181D]/80 hover:text-[#1F4E5F] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-[#1F4E5F] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163844]"
          >
            Consultar
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DED9CE] bg-[#F7F7F5] text-[#16181D] hover:bg-[#EAE4D7]/60 transition-colors md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {/* Clean mobile dropdown menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Menú móvil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#DED9CE] bg-[#F7F7F5] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#16181D] hover:bg-[#EAE4D7]/60 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 pt-2 border-t border-[#DED9CE] flex items-center justify-between px-3 py-1.5 text-xs text-[#525866]">
                <span>{hotelConfig.contact.address}, Necochea</span>
                <span>Check-in {hotelConfig.schedule.checkIn}</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
