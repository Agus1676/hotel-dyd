import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

export function Footer() {
  const { settings, buildWhatsappLink } = useHotelData();
  const whatsappUrl = buildWhatsappLink();
  const phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="border-t border-[#E2DBD0] bg-[#0F2537] text-[#FAF8F5] pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-white">
              {settings.hotel_name}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#FAF8F5]/80">{settings.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 text-[#FAF8F5]/90 hover:text-[#C85A32] transition-colors"
            >
              <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FAF8F5]/90 hover:text-[#C85A32] transition-colors"
            >
              <WhatsappIcon className="h-3.5 w-3.5 text-[#C85A32]" />
              <span>WhatsApp</span>
            </a>

            <a href="#habitaciones" className="text-[#FAF8F5]/75 hover:text-white transition-colors">
              Habitaciones
            </a>
            <a href="#servicios" className="text-[#FAF8F5]/75 hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#ubicacion" className="text-[#FAF8F5]/75 hover:text-white transition-colors">
              Ubicación
            </a>
            <Link to="/admin" className="text-[#FAF8F5]/50 hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-[#FAF8F5]/15 pt-4 flex flex-col gap-2 text-xs text-[#FAF8F5]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hotel DYD Necochea.</p>
          <p>
            Check-in: {settings.checkin_time} · Check-out: {settings.checkout_time} · Recepción 24 horas
          </p>
        </div>
      </div>
    </footer>
  );
}
