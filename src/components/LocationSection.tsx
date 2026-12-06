import { ExternalLink, Footprints, MapPin } from 'lucide-react';
import { hotelData } from '../data/hotelData';

export function LocationSection() {
  return (
    <section id="ubicacion" className="scroll-mt-16 bg-[#F1ECE4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Walking Distances Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C85A32]">
                Ubicación y Entorno
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2537] sm:text-4xl">
                {hotelData.contact.address}, {hotelData.contact.neighborhood}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/80">
                En el sector más cómodo de Necochea para dejar el auto y recorrer caminando la playa, la peatonal y el parque.
              </p>

              <ul className="mt-6 divide-y divide-[#E2DBD0] border-y border-[#E2DBD0]">
                {hotelData.walkingReferences.map((ref) => (
                  <li key={ref.place} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0F2537]">{ref.place}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#0F2537]/75">
                        {ref.detail}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FAF8F5] border border-[#E2DBD0] px-2.5 py-1 text-xs font-semibold text-[#0F2537]">
                      <Footprints size={13} strokeWidth={1.7} className="text-[#C85A32]" aria-hidden="true" />
                      {ref.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={hotelData.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2537] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C85A32]"
              >
                <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Abrir en Google Maps</span>
                <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-7">
            <div className="h-[320px] sm:h-[400px] lg:h-full lg:min-h-[420px] overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5]">
              <iframe
                title="Mapa de Hotel DYD en Villa Díaz Vélez, Necochea"
                src={hotelData.maps.embedUrl}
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
