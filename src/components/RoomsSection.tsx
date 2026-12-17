import { useState } from 'react';
import { Bath, Check, ChevronLeft, ChevronRight, Maximize2, Sparkles, Tv, Users, Wifi } from 'lucide-react';
import { useHotelData } from '../context/HotelDataContext';
import type { RoomRecord } from '../types/hotel';
import { WhatsappIcon } from './WhatsappIcon';

function renderAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('wi-fi') || lower.includes('wifi')) {
    return <Wifi size={14} className="shrink-0 text-[#C8A97E]" aria-hidden="true" />;
  }
  if (lower.includes('tv')) {
    return <Tv size={14} className="shrink-0 text-[#C8A97E]" aria-hidden="true" />;
  }
  if (lower.includes('baño')) {
    return <Bath size={14} className="shrink-0 text-[#C8A97E]" aria-hidden="true" />;
  }
  if (lower.includes('ropa')) {
    return <Sparkles size={14} className="shrink-0 text-[#C8A97E]" aria-hidden="true" />;
  }
  return <Check size={14} className="shrink-0 text-[#C8A97E]" aria-hidden="true" />;
}

function RoomCard({ room }: { room: RoomRecord }) {
  const { settings, buildRoomConsultLink, formatRoomRate } = useHotelData();
  const [photoIndex, setPhotoIndex] = useState(0);

  const images = room.imagenes.length > 0 ? room.imagenes : ['/images/hotel/hab-doble.webp'];
  const safeIndex = photoIndex < images.length ? photoIndex : 0;
  const totalPhotos = images.length;
  const activePhoto = images[safeIndex];
  const isUnavailable = room.estado === 'sin_disponibilidad';

  return (
    <article className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-auto flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-white">
      <div>
        <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5]">
          <img
            src={activePhoto}
            alt={room.nombre}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {isUnavailable && (
            <span className="absolute top-3 left-3 rounded-full bg-[#181A1B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              Sin disponibilidad
            </span>
          )}

          {totalPhotos > 1 && (
            <>
              <div className="absolute inset-x-2.5 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={() => setPhotoIndex((p) => (p - 1 + totalPhotos) % totalPhotos)}
                  aria-label={`Foto anterior de ${room.nombre}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#181A1B]/70 text-white backdrop-blur-sm hover:bg-[#181A1B]"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIndex((p) => (p + 1) % totalPhotos)}
                  aria-label={`Siguiente foto de ${room.nombre}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#181A1B]/70 text-white backdrop-blur-sm hover:bg-[#181A1B]"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#181A1B]/70 px-2.5 py-1 backdrop-blur-sm">
                <span className="text-[10px] font-medium text-white">
                  {safeIndex + 1} / {totalPhotos}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5C6266]">
            <span className="inline-flex items-center gap-1 text-[#181A1B] font-semibold">
              <Users size={13} className="text-[#C8A97E]" aria-hidden="true" />
              Hasta {room.capacidad_personas}
            </span>
            <span className="inline-flex items-center gap-1">
              <Maximize2 size={12} className="text-[#C8A97E]" aria-hidden="true" />
              {room.metros_cuadrados} m²
            </span>
            <span>{room.configuracion_camas}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#181A1B]">
            {room.nombre}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#5C6266]">{room.descripcion}</p>

          <ul className="mt-5 grid grid-cols-2 gap-2 border-t border-[#EAE5DC] pt-4">
            {room.amenities.slice(0, 4).map((amenity) => (
              <li key={amenity} className="flex items-center gap-1.5 text-xs font-medium text-[#181A1B]">
                {renderAmenityIcon(amenity)}
                <span className="truncate">{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-3">
        <div className="flex items-baseline justify-between border-t border-[#EAE5DC] pt-3.5">
          {settings.show_prices && room.precio_noche_ars > 0 ? (
            <>
              <span className="text-xs text-[#5C6266]">Por noche</span>
              <span className="text-lg font-bold tabular-nums text-[#181A1B]">
                {formatRoomRate(room)}
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-[#5C6266]">Tarifa directa · Consultar</span>
          )}
        </div>

        <a
          href={buildRoomConsultLink(room.nombre)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181A1B] px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#C8A97E] hover:text-[#181A1B]"
        >
          <WhatsappIcon className="h-4 w-4" />
          <span>Consultar esta habitación</span>
        </a>
      </div>
    </article>
  );
}

export function RoomsSection() {
  const { rooms, loading } = useHotelData();
  const visibleRooms = rooms.filter((r) => r.estado !== 'pausada');

  return (
    <section id="habitaciones" className="scroll-mt-16 border-t border-[#EAE5DC] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
              HABITACIONES & TARIFAS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
              Categorías para parejas y familias
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C6266]">
            Deslizá en celular para comparar categorías. Desayuno artesanal y ropa blanca incluidos.
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[460px] animate-pulse rounded-[20px] border border-[#EAE5DC] bg-[#FAF8F5]" />
            ))}
          </div>
        ) : (
          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
            {visibleRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
