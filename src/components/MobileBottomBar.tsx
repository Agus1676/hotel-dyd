import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

export function MobileBottomBar() {
  const { buildWhatsappLink } = useHotelData();
  const whatsappUrl = buildWhatsappLink();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2DBD0] bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-4 py-3 text-sm font-semibold text-white transition-colors active:bg-[#A94724]"
        >
          <span>Reservar / Consultar</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir WhatsApp de Hotel DYD"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2537] text-white"
        >
          <WhatsappIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
