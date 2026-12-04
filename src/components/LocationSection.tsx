import { motion } from 'framer-motion';
import { Car, ExternalLink, Footprints, MapPin } from 'lucide-react';
import { hotelConfig } from '../config/hotelConfig';

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="scroll-mt-24 border-t border-[#DED9CE] bg-[#EAE4D7]/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Real Walking/Driving Distances & Address */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#1F4E5F]">
                UBICACIÓN ESTRATÉGICA • VILLA DÍAZ VÉLEZ
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#16181D] sm:text-3xl">
                Cerca del mar, del bosque y del pulso gastronómico.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                Ubicado en <strong className="font-semibold text-[#16181D]">{hotelConfig.contact.address}</strong>, Hotel DYD te permite dejar el auto estacionado y moverte caminando hacia la playa y el centro turístico de Necochea.
              </p>

              {/* Nearby Times List */}
              <ul className="mt-6 divide-y divide-[#DED9CE] border-y border-[#DED9CE]" aria-label="Distancias a puntos de interés">
                {hotelConfig.nearbyPoints.map((point) => (
                  <li key={point.place} className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <p className="text-sm font-semibold text-[#16181D]">{point.place}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#525866]">{point.detail}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#F7F7F5] border border-[#DED9CE] px-2.5 py-1 text-xs font-semibold text-[#1F4E5F]">
                        {point.mode === 'A pie' ? (
                          <Footprints size={12} strokeWidth={1.7} aria-hidden="true" />
                        ) : (
                          <Car size={12} strokeWidth={1.7} aria-hidden="true" />
                        )}
                        {point.time}
                      </span>
                      <p className="mt-0.5 text-[10px] uppercase tracking-widest text-[#525866]">
                        {point.mode}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={hotelConfig.coordinates.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4E5F] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163844]"
              >
                <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Abrir en Google Maps</span>
                <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-2xl border border-[#DED9CE] bg-[#F7F7F5] p-2 sm:p-2.5">
              <div className="relative h-[320px] sm:h-[400px] lg:h-full lg:min-h-[420px] w-full overflow-hidden rounded-xl bg-[#EAE4D7]">
                <iframe
                  title="Mapa de ubicación de Hotel DYD en Calle 77 N° 314, Necochea"
                  src={hotelConfig.coordinates.embedMapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 contrast-[0.98] saturate-[0.92]"
                  allowFullScreen
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1.5 py-1 text-xs text-[#525866]">
                <span className="font-medium text-[#16181D]">
                  {hotelConfig.contact.address} • {hotelConfig.contact.postalCode} {hotelConfig.contact.city}
                </span>
                <span className="uppercase tracking-widest text-[10px]">
                  38°34&apos;56&quot;S 58°42&apos;56&quot;O
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
