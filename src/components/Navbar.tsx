import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

const navLinks = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'habitaciones', label: 'Habitaciones', href: '#habitaciones' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'galeria', label: 'Galería', href: '#galeria' },
  { id: 'ubicacion', label: 'Ubicación', href: '#ubicacion' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('inicio');
  const { settings, buildWhatsappLink } = useHotelData();
  const whatsappHref = buildWhatsappLink();
  const phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-[#EAE5DC] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left: Typographic Brand Logo */}
          <a href="#inicio" className="flex items-center gap-2.5">
            {settings.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings.hotel_name}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-tight text-[#181A1B]">
                  {settings.hotel_name || 'DYD'}
                </span>
                <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#5C6266]">
                  {settings.hotel_subtitle || 'HOTEL · NECOCHEA'}
                </span>
              </div>
            )}
          </a>

          {/* Center: Clean Links with Subtle Active Indicator */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-[#181A1B]' : 'text-[#5C6266] hover:text-[#181A1B]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C8A97E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Direct WhatsApp + Dark Pill CTA "Reservar →" */}
          <div className="flex items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DC] bg-white text-[#181A1B] hover:border-[#C8A97E] transition-colors"
            >
              <WhatsappIcon className="h-4 w-4" />
            </a>

            <a
              href="#cotizador"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#181A1B] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2C3033]"
            >
              <span>Reservar</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DC] bg-white text-[#181A1B] lg:hidden"
            >
              <Menu size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#181A1B]/45 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              aria-label="Menú móvil"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-80 max-w-[85vw] flex-col justify-between border-l border-[#EAE5DC] bg-[#FAF8F5] p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EAE5DC] pb-4">
                  <span className="font-serif text-xl font-semibold text-[#181A1B]">
                    {settings.hotel_name} · {settings.hotel_subtitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Cerrar menú"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DC] bg-white text-[#181A1B]"
                  >
                    <X size={17} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-3">
                  {navLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-serif text-2xl font-medium text-[#181A1B] py-1.5 hover:text-[#C8A97E] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#EAE5DC] pt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181A1B] px-4 py-3 text-sm font-semibold text-white"
                >
                  <WhatsappIcon className="h-4 w-4 text-[#C8A97E]" />
                  <span>Consultar por WhatsApp</span>
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={phoneHref}
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#EAE5DC] bg-white py-2.5 text-xs font-medium text-[#181A1B]"
                  >
                    <Phone size={13} aria-hidden="true" />
                    <span>Llamar</span>
                  </a>
                  <a
                    href={settings.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#EAE5DC] bg-white py-2.5 text-xs font-medium text-[#181A1B]"
                  >
                    <MapPin size={13} aria-hidden="true" />
                    <span>Mapa</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
