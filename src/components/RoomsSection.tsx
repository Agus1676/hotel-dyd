import { useState } from 'react';
import { Bath, Check, ChevronLeft, ChevronRight, Sparkles, Tv, Users, Wifi } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import type { RoomRecord } from '../types/hotel';
import { WhatsappIcon } from './WhatsappIcon';

function renderAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('wi-fi') || lower.includes('wifi')) {
    return <Wifi size={14} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
  }
  if (lower.includes('tv')) {
    return <Tv size={14} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
  }
  if (lower.includes('baño')) {
    return <Bath size={14} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
  }
  if (lower.includes('ropa')) {
    return <Sparkles size={14} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
  }
  return <Check size={14} strokeWidth={1.8} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
}

function RoomCard({ room }: { room: RoomRecord }) {
  const { settings, buildRoomConsultLink, formatRate } = useHotelData();
  const [photoIndex, setPhotoIndex] = useState(0);

  const images =
    room.imagenes.length > 0 ? room.imagenes : ['/images/hotel/hab-doble.webp'];
  const safeIndex = photoIndex < images.length ? photoIndex : 0;
  const totalPhotos = images.length;
  const activePhoto = images[safeIndex];

  const prevPhoto = () => setPhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  const nextPhoto = () => setPhotoIndex((prev) => (prev + 1) % totalPhotos);

  const isUnavailable = room.estado === 'sin_disponibilidad';
  const roomWhatsappUrl = buildRoomConsultLink(room.nombre);

  return (
    <article className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-auto flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5]">
      <div>
        <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE4]">
          <img
            src={activePhoto}
            alt={`${room.nombre} - Hotel DYD Necochea`}
            loading="lazy"
            width={1200}
            height={896}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />

          {isUnavailable && (
            <span className="absolute top-3 left-3 rounded-lg bg-[#0F2537]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              Sin disponibilidad
            </span>
          )}

          {totalPhotos > 1 && (
            <>
              <div className="absolute inset-x-2.5 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label={`Foto anterior de ${room.nombre}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2537]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#0F2537]"
                >
                  <ChevronLeft size={16} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label={`Siguiente foto de ${room.nombre}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2537]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#0F2537]"
                >
                  <ChevronRight size={16} strokeWidth={2} />
                </button>
              </div>

              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0F2537]/75 px-2.5 py-1 backdrop-blur-sm">
                {images.map((img, idx) => (
                  <button
                    key={`${room.id}-${img}-${idx}`}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    aria-label={`Ver foto ${idx + 1} de ${room.nombre}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === safeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                  />
                ))}
                <span className="ml-1 text-[10px] font-medium text-white/90">
                  {safeIndex + 1}/{totalPhotos}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#0F2537]/70">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2537]">
              <Users size={14} strokeWidth={1.8} className="text-[#C85A32]" aria-hidden="true" />
              Hasta {room.capacidad_personas} {room.capacidad_personas === 1 ? 'huésped' : 'huéspedes'}
            </span>
            <span>{room.configuracion_camas}</span>
          </div>

          <div className="mt-2.5 flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl font-medium text-[#0F2537]">{room.nombre}</h3>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">{room.descripcion}</p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#E2DBD0] pt-4">
            {room.amenities.slice(0, 4).map((amenity) => (
              <li key={amenity} className="flex items-center gap-2 text-xs font-medium text-[#0F2537]">
                {renderAmenityIcon(amenity)}
                <span className="truncate">{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-3">
        <div className="flex items-baseline justify-between border-t border-[#E2DBD0]/80 pt-3">
          {settings.show_prices && room.precio_noche_ars > 0 ? (
            <>
              <span className="text-xs text-[#0F2537]/65">Tarifa por noche</span>
              <span className="font-sans text-lg font-bold tabular-nums text-[#0F2537]">
                {formatRate(room.precio_noche_ars, room.precio_noche_usd)}
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-[#0F2537]/70">
              Tarifa directa · Consultar por WhatsApp
            </span>
          )}
        </div>

        <a
          href={roomWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 ${
            isUnavailable
              ? 'bg-[#0F2537]/75 hover:bg-[#0F2537]'
              : 'bg-[#0F2537] hover:bg-[#C85A32]'
          }`}
        >
          <WhatsappIcon className="h-4 w-4" />
          <span>{isUnavailable ? 'Consultar otras fechas' : 'Consultar esta habitación'}</span>
        </a>
      </div>
    </article>
  );
}

export function RoomsSection() {
  const { rooms, loading } = useHotelData();
  const visibleRooms = rooms.filter((r) => r.estado !== 'pausada');

  return (
    <section id="habitaciones" className="scroll-mt-16 bg-[#F1ECE4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C85A32]">
              Habitaciones
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2537] sm:text-4xl">
              Categorías para parejas y familias
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#0F2537]/75">
            Deslizá en celular para recorrer nuestras habitaciones. Todas incluyen desayuno continental diario y ropa blanca.
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[460px] animate-pulse rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5]" />
            ))}
          </div>
        ) : (
          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {visibleRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
