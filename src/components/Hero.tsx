import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, Users } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import { hotelData } from '../data/hotelData';
import { WhatsappIcon } from './WhatsappIcon';

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().split('T')[0];
}

function addDaysIso(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function Hero() {
  const { settings, activePromotion, buildHeroAvailabilityLink } = useHotelData();
  const today = getTodayIso();
  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(addDaysIso(today, 2));
  const [guests, setGuests] = useState<number>(2);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (value && checkOut <= value) {
      setCheckOut(addDaysIso(value, 1));
    }
  };

  const quickConsultUrl = buildHeroAvailabilityLink({ checkIn, checkOut, guests });

  return (
    <section
      id="inicio"
      className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#0F2537] text-[#FAF8F5]"
    >
      <img
        src={hotelData.hero.image}
        alt={hotelData.hero.imageAlt}
        fetchPriority="high"
        width={1200}
        height={896}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0F2537]/92 via-[#0F2537]/58 to-[#0F2537]/42"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-16 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
        {activePromotion && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#C85A32]/50 bg-[#0F2537]/85 px-3.5 py-2 text-xs text-[#FAF8F5] backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1 rounded-md bg-[#C85A32] px-2 py-0.5 font-bold uppercase tracking-wider text-white">
              <Tag size={11} aria-hidden="true" />
              {activePromotion.descuento_texto || activePromotion.codigo_o_etiqueta || 'Promo'}
            </span>
            <span className="font-semibold">{activePromotion.titulo}</span>
            {activePromotion.descripcion && (
              <span className="hidden sm:inline text-[#FAF8F5]/75">
                — {activePromotion.descripcion}
              </span>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]/85">
            {hotelData.locationTag}
          </p>

          <h1 className="mt-3 font-serif text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.45rem]">
            {settings.hero_highlight || hotelData.hero.headline}
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF8F5]/88">
            {hotelData.hero.subheadline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="mt-8 rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5] p-3.5 text-[#0F2537] shadow-xl sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4">
            <label className="lg:col-span-3 flex flex-col gap-1.5 rounded-xl bg-[#F1ECE4]/75 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/70">
                <Calendar size={13} strokeWidth={1.8} className="text-[#C85A32]" aria-hidden="true" />
                Fecha de ingreso
              </span>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#0F2537] focus:outline-none"
              />
            </label>

            <label className="lg:col-span-3 flex flex-col gap-1.5 rounded-xl bg-[#F1ECE4]/75 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/70">
                <Calendar size={13} strokeWidth={1.8} className="text-[#C85A32]" aria-hidden="true" />
                Fecha de salida
              </span>
              <input
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#0F2537] focus:outline-none"
              />
            </label>

            <label className="lg:col-span-2 flex flex-col gap-1.5 rounded-xl bg-[#F1ECE4]/75 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/70">
                <Users size={13} strokeWidth={1.8} className="text-[#C85A32]" aria-hidden="true" />
                Huéspedes
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-semibold text-[#0F2537] focus:outline-none"
              >
                <option value={1}>1 persona</option>
                <option value={2}>2 personas</option>
                <option value={3}>3 personas</option>
                <option value={4}>4 personas</option>
              </select>
            </label>

            <div className="lg:col-span-4 flex">
              <a
                href={quickConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A94724]"
              >
                <WhatsappIcon className="h-4 w-4" />
                <span>Consultar disponibilidad</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
