import { useState } from 'react';
import { ArrowRight, BedDouble, Calendar, Plus, Tag, Users } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import { WhatsappIcon } from './WhatsappIcon';

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().split('T')[0];
}

function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function QuoteBar() {
  const {
    rooms,
    cms,
    settings,
    calculateQuote,
    formatArs,
    buildQuoteWhatsappLink,
  } = useHotelData();

  const availableRooms = rooms.filter((r) => r.estado !== 'pausada');
  const today = getTodayIso();

  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(addDaysIso(today, 3));
  const [guests, setGuests] = useState<number>(2);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    availableRooms[0]?.id ?? ''
  );
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [quoteReady, setQuoteReady] = useState<boolean>(false);

  const selectedRoom =
    availableRooms.find((r) => r.id === selectedRoomId) ?? availableRooms[0];

  const handleCheckIn = (val: string) => {
    setCheckIn(val);
    if (val && checkOut <= val) {
      setCheckOut(addDaysIso(val, 1));
    }
  };

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quote = selectedRoom
    ? calculateQuote({
        room: selectedRoom,
        checkIn,
        checkOut,
        selectedExtraIds: selectedExtras,
        promoCode,
      })
    : null;

  const extrasLabels = cms.extras
    .filter((e) => selectedExtras.includes(e.id))
    .map((e) => e.label);

  const totalFormatted = quote
    ? settings.show_prices
      ? formatArs(quote.finalTotalArs)
      : 'A cotizar'
    : 'A cotizar';

  const whatsappUrl = selectedRoom && quote
    ? buildQuoteWhatsappLink({
        roomName: selectedRoom.nombre,
        checkIn,
        checkOut,
        nights: quote.nights,
        guests,
        totalFormatted,
        extrasLabels,
      })
    : '#';

  return (
    <section id="cotizador" className="relative z-20 -mt-12 pb-10 sm:-mt-14 sm:pb-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-[#EAE5DC] bg-white p-4 shadow-[0_20px_50px_rgba(24,26,27,0.08)] sm:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-3.5">
            <label className="lg:col-span-3 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C6266]">
                <Calendar size={12} className="text-[#C8A97E]" aria-hidden="true" />
                Check-in
              </span>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => handleCheckIn(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#181A1B] focus:outline-none"
              />
            </label>

            <label className="lg:col-span-3 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C6266]">
                <Calendar size={12} className="text-[#C8A97E]" aria-hidden="true" />
                Check-out
              </span>
              <input
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#181A1B] focus:outline-none"
              />
            </label>

            <label className="lg:col-span-2 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C6266]">
                <Users size={12} className="text-[#C8A97E]" aria-hidden="true" />
                Huéspedes
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#181A1B] focus:outline-none"
              >
                <option value={1}>1 persona</option>
                <option value={2}>2 personas</option>
                <option value={3}>3 personas</option>
                <option value={4}>4 personas</option>
                <option value={5}>5 personas</option>
                <option value={6}>6 personas</option>
              </select>
            </label>

            <label className="lg:col-span-2 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C6266]">
                <BedDouble size={12} className="text-[#C8A97E]" aria-hidden="true" />
                Categoría
              </span>
              <select
                value={selectedRoom?.id ?? ''}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#181A1B] focus:outline-none truncate"
              >
                {availableRooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </select>
            </label>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="button"
                onClick={() => setQuoteReady(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#181A1B] px-4 py-3.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#2C3033]"
              >
                <span>Consultar</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Quote Breakdown & Extras */}
          {quoteReady && selectedRoom && quote && (
            <div className="mt-4 border-t border-[#EAE5DC] pt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6266]">
                  <span className="font-semibold text-[#181A1B]">
                    {quote.nights} {quote.nights === 1 ? 'noche' : 'noches'} · {selectedRoom.nombre}
                  </span>
                  {quote.seasonName && (
                    <span className="rounded-full bg-[#FAF8F5] border border-[#EAE5DC] px-2.5 py-0.5 text-[11px] font-medium text-[#181A1B]">
                      {quote.seasonName}
                    </span>
                  )}
                  {quote.discountLabel && (
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      -{quote.discountPercent}% ({quote.discountLabel})
                    </span>
                  )}
                </div>

                {/* Optional Extras & Promo Code */}
                <div className="flex flex-wrap items-center gap-2">
                  {cms.extras.map((extra) => {
                    const active = selectedExtras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra.id)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#181A1B] bg-[#181A1B] text-white'
                            : 'border-[#EAE5DC] bg-[#FAF8F5] text-[#5C6266] hover:text-[#181A1B]'
                        }`}
                      >
                        <Plus size={12} aria-hidden="true" />
                        <span>
                          {extra.label} ({formatArs(extra.price_ars)})
                        </span>
                      </button>
                    );
                  })}

                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-1">
                    <Tag size={12} className="text-[#C8A97E]" aria-hidden="true" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Código promo"
                      className="w-24 bg-transparent text-xs font-medium text-[#181A1B] placeholder:text-[#5C6266]/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE5DC] pt-3 lg:border-t-0 lg:pt-0">
                {settings.show_prices && (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5C6266]">
                      Total estimado
                    </p>
                    <p className="text-xl font-bold tabular-nums text-[#181A1B]">
                      {formatArs(quote.finalTotalArs)}
                    </p>
                  </div>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181A1B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C8A97E] hover:text-[#181A1B]"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  <span>Enviar consulta por WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
