import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import { hotelConfig } from '../config/hotelConfig';
import { AmenityIcon } from './AmenityIcon';

export function ExperienceBento() {
  const { experience } = hotelConfig;

  return (
    <section
      id="experiencia"
      className="scroll-mt-24 border-t border-[#DED9CE] bg-[#F7F7F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#1F4E5F]">
            {experience.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#16181D] sm:text-3xl lg:text-4xl">
            {experience.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525866]">
            {experience.description}
          </p>
        </div>

        {/* Asymmetric Architectural Bento Mosaic */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5"
        >
          {/* Featured Editorial Tile: Desayuno Continental + Editorial Photo */}
          <article className="group overflow-hidden rounded-2xl border border-[#DED9CE] bg-[#EAE4D7]/70 sm:col-span-2 lg:col-span-7 lg:row-span-2 flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE4D7]">
              <img
                src={experience.editorialImage}
                alt={experience.editorialImageAlt}
                loading="lazy"
                width={1080}
                height={680}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#F7F7F5]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#1F4E5F] backdrop-blur-sm">
                <Coffee size={13} strokeWidth={1.8} aria-hidden="true" />
                Incluido en la estadía
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#16181D]">
                  {experience.editorialCaption.title}
                </h3>
                <span className="text-xs font-medium text-[#1F4E5F]">
                  {experience.editorialCaption.hours}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                {experience.editorialCaption.detail}
              </p>
            </div>
          </article>

          {/* Service 1 & 2 stacked beside featured breakfast card on desktop */}
          {experience.services.slice(0, 2).map((service, idx) => (
            <article
              key={service.id}
              className={`rounded-2xl border border-[#DED9CE] p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between transition-colors ${
                idx === 1 ? 'bg-[#EAE4D7]/55' : 'bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F4E5F]/10 text-[#1F4E5F]">
                  <AmenityIcon name={service.icon} size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                {service.badge && (
                  <span className="rounded-md border border-[#DED9CE] bg-[#F7F7F5] px-2.5 py-0.5 text-[11px] font-medium text-[#1F4E5F]">
                    {service.badge}
                  </span>
                )}
              </div>

              <div className="mt-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#16181D]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                  {service.subtitle}
                </p>
              </div>
            </article>
          ))}

          {/* Bottom row of 3 balanced architectural blocks (4 cols each on 12-col grid) */}
          {experience.services.slice(2).map((service, idx) => (
            <article
              key={service.id}
              className={`rounded-2xl border border-[#DED9CE] p-5 sm:p-6 lg:col-span-4 flex flex-col justify-between ${
                idx === 1 ? 'bg-[#EAE4D7]/45' : 'bg-white'
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE4D7] text-[#1F4E5F]">
                <AmenityIcon name={service.icon} size={19} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="mt-5">
                <h3 className="font-display text-base font-bold text-[#16181D]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                  {service.subtitle}
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
