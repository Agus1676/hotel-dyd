import { Instagram, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

export function Footer() {
  const { settings, cms, buildWhatsappLink } = useHotelData();
  const whatsappUrl = buildWhatsappLink();
  const phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="border-t border-[#EAE5DC] bg-[#181A1B] text-[#FAF8F5] pb-20 md:pb-0">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold text-white">
              {settings.hotel_name} · <span className="text-[#C8A97E]">{settings.hotel_subtitle}</span>
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#FAF8F5]/75">{cms.footer_tagline}</p>
            <p className="mt-2 text-xs text-[#FAF8F5]/60">{settings.address}</p>
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end text-xs sm:text-sm">
            <a href={phoneHref} className="inline-flex items-center gap-1.5 hover:text-[#C8A97E] transition-colors">
              <Phone size={14} aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#C8A97E] transition-colors"
            >
              <WhatsappIcon className="h-3.5 w-3.5 text-[#C8A97E]" />
              <span>WhatsApp</span>
            </a>

            {settings.instagram_url && (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#C8A97E] transition-colors"
              >
                <Instagram size={14} aria-hidden="true" />
                <span>Instagram</span>
              </a>
            )}

            <Link to="/admin" className="text-[#FAF8F5]/55 hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 flex flex-col gap-2 text-xs text-[#FAF8F5]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.hotel_name} Hotel Necochea ·{' '}
            <a
              href="https://agustinpollan.vercel.app/#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A97E] hover:underline"
            >
              Desarrollado por Agustin Pollan
            </a>
          </p>
          <p>
            Check-in: {settings.checkin_time} · Check-out: {settings.checkout_time}
          </p>
        </div>
      </div>
    </footer>
  );
}
