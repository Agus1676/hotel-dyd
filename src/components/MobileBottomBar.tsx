import { useEffect, useState } from 'react';
import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

export function MobileBottomBar() {
  const { buildWhatsappLink } = useHotelData();
  const whatsappUrl = buildWhatsappLink();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EAE5DC] bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <a
          href="#cotizador"
          className="flex flex-1 items-center justify-center rounded-full bg-[#181A1B] px-4 py-3 text-sm font-semibold text-white"
        >
          Cotizar / Reservar
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp DYD Hotel"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C8A97E] text-[#181A1B]"
        >
          <WhatsappIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
