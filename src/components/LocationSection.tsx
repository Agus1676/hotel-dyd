import { ExternalLink, Footprints, MapPin } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import { MAPS_EMBED_URL, WALKING_REFERENCES } from '../data/hotelData';

export function LocationSection() {
  const { settings } = useHotelData();

  return (
    <section id="ubicacion" className="scroll-mt-16 border-t border-[#EAE5DC] bg-[#FAF8F5] py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
                UBICACIÓN
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
                {settings.address}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6266]">
                En Villa Díaz Vélez, a pasos de la playa y de la peatonal comercial de la Calle 83.
              </p>

              <ul className="mt-6 divide-y divide-[#EAE5DC] border-y border-[#EAE5DC]">
                {WALKING_REFERENCES.map((ref) => (
                  <li key={ref.place} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-[#181A1B]">{ref.place}</p>
                      <p className="mt-0.5 text-xs text-[#5C6266]">{ref.detail}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#EAE5DC] bg-white px-2.5 py-1 text-xs font-semibold text-[#181A1B]">
                      <Footprints size={12} className="text-[#C8A97E]" aria-hidden="true" />
                      {ref.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#181A1B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2C3033]"
              >
                <MapPin size={15} aria-hidden="true" />
                <span>Abrir en Google Maps</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[320px] sm:h-[400px] lg:h-full lg:min-h-[420px] overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-white">
              <iframe
                title="Mapa de DYD Hotel en Villa Díaz Vélez, Necochea"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
