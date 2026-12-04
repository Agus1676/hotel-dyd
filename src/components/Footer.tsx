import { hotelConfig } from '../config/hotelConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DED9CE] bg-[#EAE4D7]/80 text-[#16181D]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Brand + Address */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1F4E5F] text-[#F7F7F5]"
                aria-hidden="true"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 5.5H10.5C13.8137 5.5 16.5 8.18629 16.5 11.5C16.5 14.8137 13.8137 17.5 10.5 17.5H5V5.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M9.5 9.5H14.5C17.2614 9.5 19.5 11.7386 19.5 14.5V18.5H9.5V9.5Z"
                    stroke="#EAE4D7"
                    strokeWidth="1.4"
                  />
                </svg>
              </span>
              <span className="font-display text-sm font-bold tracking-[0.06em]">
                {hotelConfig.name}
              </span>
            </div>

            <span className="hidden sm:inline text-[#DED9CE]" aria-hidden="true">|</span>

            <p className="text-xs sm:text-sm text-[#525866]">
              {hotelConfig.contact.address}, {hotelConfig.contact.city}, {hotelConfig.contact.province} •{' '}
              <a
                href={hotelConfig.contact.phoneHref}
                className="font-medium text-[#16181D] hover:text-[#1F4E5F] transition-colors"
              >
                {hotelConfig.contact.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Compact Navigation */}
          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#16181D]/85 pr-14 sm:pr-0"
          >
            <a href="#habitaciones" className="hover:text-[#1F4E5F] transition-colors">
              Habitaciones
            </a>
            <a href="#experiencia" className="hover:text-[#1F4E5F] transition-colors">
              Experiencia
            </a>
            <a href="#ubicacion" className="hover:text-[#1F4E5F] transition-colors">
              Ubicación
            </a>
          </nav>
        </div>

        <div className="mt-5 border-t border-[#DED9CE] pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#525866] pr-14 sm:pr-0">
          <p>
            © {currentYear} {hotelConfig.name} Necochea. Todos los derechos reservados.
          </p>
          <p>
            Check-in {hotelConfig.schedule.checkIn} • Check-out {hotelConfig.schedule.checkOut}
          </p>
        </div>
      </div>
    </footer>
  );
}
