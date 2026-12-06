import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import { hotelData } from '../data/hotelData';
import { WhatsappIcon } from './WhatsappIcon';

const navLinks = [
  { label: 'Habitaciones', href: '#habitaciones' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings, buildWhatsappLink } = useHotelData();
  const whatsappHref = buildWhatsappLink();
  const phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-[#E2DBD0] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="font-sans text-xs sm:text-sm font-bold tracking-[0.14em] text-[#0F2537] uppercase"
          >
            {settings.hotel_name || hotelData.brandName}
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#0F2537]/80 hover:text-[#C85A32] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A32] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A94724]"
            >
              <WhatsappIcon className="h-3.5 w-3.5" />
              <span>Reservar</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DBD0] bg-[#FAF8F5] text-[#0F2537] hover:bg-[#F1ECE4] transition-colors md:hidden"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="fixed inset-0 z-50 flex h-dvh flex-col justify-between bg-[#0F2537] px-6 py-6 text-[#FAF8F5] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#FAF8F5]/15 pb-4">
              <span className="text-xs font-bold tracking-[0.14em] uppercase">
                {settings.hotel_name || hotelData.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#FAF8F5]/20 text-[#FAF8F5]"
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            <nav className="flex flex-col gap-5 py-6">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-3xl font-medium text-[#FAF8F5] hover:text-[#C85A32] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#FAF8F5]/15 pt-5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#C85A32] px-4 py-3.5 text-sm font-semibold text-white"
              >
                <WhatsappIcon className="h-4 w-4" />
                <span>Escribir por WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#FAF8F5]/20 px-3 py-3 text-xs font-medium text-[#FAF8F5]"
                >
                  <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Llamar</span>
                </a>
                <a
                  href={hotelData.maps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#FAF8F5]/20 px-3 py-3 text-xs font-medium text-[#FAF8F5]"
                >
                  <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
