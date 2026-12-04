import { motion } from 'framer-motion';
import { ArrowDownRight, Coffee, Waves } from 'lucide-react';
import { buildWhatsappUrl, hotelConfig } from '../config/hotelConfig';

export function Hero() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F7F7F5] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#1F4E5F]">
              {hotelConfig.heroEyebrow}
            </p>

            <h1 className="mt-3.5 font-display text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#16181D] sm:text-4xl lg:text-[2.75rem]">
              {hotelConfig.heroHeadline}
            </h1>

            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#525866]">
              {hotelConfig.heroSubheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#1F4E5F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163844]"
              >
                Consultar disponibilidad
              </a>

              <a
                href="#habitaciones"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DED9CE] bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#16181D] transition-colors duration-200 hover:bg-[#EAE4D7]/70"
              >
                <span>Explorar habitaciones</span>
                <ArrowDownRight size={16} strokeWidth={1.8} className="text-[#1F4E5F]" aria-hidden="true" />
              </a>
            </div>

            {/* Subtle architectural data strip */}
            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-[#DED9CE] pt-5 text-left">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-widest text-[#525866]">
                  Ubicación
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#16181D]">
                  {hotelConfig.contact.address}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-widest text-[#525866]">
                  Check-in
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#16181D]">
                  {hotelConfig.schedule.checkIn}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-widest text-[#525866]">
                  Recepción
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#16181D]">
                  24 horas
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Framed Architectural Photograph + Compact Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-[#DED9CE] bg-[#EAE4D7] p-2 sm:p-2.5">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-xl bg-[#EAE4D7]">
                <img
                  src={hotelConfig.heroImage}
                  alt={hotelConfig.heroImageAlt}
                  fetchPriority="high"
                  width={1280}
                  height={880}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>

              {/* Badge 1: Top-left floating pill */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2.5 rounded-xl border border-[#DED9CE]/90 bg-[#F7F7F5]/95 px-3 py-2 backdrop-blur-md shadow-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1F4E5F]/10 text-[#1F4E5F]">
                  <Waves size={15} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#16181D]">
                    {hotelConfig.heroBadges.primary.label}
                  </p>
                  <p className="text-[11px] text-[#525866]">
                    {hotelConfig.heroBadges.primary.sublabel}
                  </p>
                </div>
              </div>

              {/* Badge 2: Bottom-right floating pill */}
              <div className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 flex items-center gap-2.5 rounded-xl border border-[#DED9CE]/90 bg-[#F7F7F5]/95 px-3 py-2 backdrop-blur-md shadow-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAE4D7] text-[#1F4E5F]">
                  <Coffee size={15} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#16181D]">
                    {hotelConfig.heroBadges.secondary.label}
                  </p>
                  <p className="text-[11px] text-[#525866]">
                    {hotelConfig.heroBadges.secondary.sublabel}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
