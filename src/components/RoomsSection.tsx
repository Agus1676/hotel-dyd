import { useEffect, useState } from 'react';
import { Bath, Check, ChevronLeft, ChevronRight, Sparkles, Tv, Users, Wifi, X } from 'lucide-react';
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

function RoomDetailModal({
  room,
  onClose,
}: {
  room: RoomRecord;
  onClose: () => void;
}) {
  const { settings, buildRoomConsultLink, formatRoomRate } = useHotelData();
  const [activeIdx, setActiveIdx] = useState(0);

  const images = room.imagenes.length > 0 ? room.imagenes : ['/images/hotel/matrimonial-1.jpg'];
  const safeIdx = activeIdx < images.length ? activeIdx : 0;
  const total = images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIdx((p) => (p + 1) % total);
      if (e.key === 'ArrowLeft') setActiveIdx((p) => (p - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, total]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A1B]/70 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={room.nombre}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border border-[#EAE5DC] bg-white shadow-2xl lg:grid lg:grid-cols-12"
      >
        {/* Left: Large Photo Viewer + Thumbnails */}
        <div className="lg:col-span-7 flex flex-col bg-[#181A1B]">
          <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
            <img
              src={images[safeIdx]}
              alt={`${room.nombre} - Foto ${safeIdx + 1}`}
              className="h-full w-full object-cover"
            />
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIdx((p) => (p - 1 + total) % total)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#181A1B]/75 text-white hover:bg-[#181A1B]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((p) => (p + 1) % total)}
                  aria-label="Siguiente foto"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#181A1B]/75 text-white hover:bg-[#181A1B]"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            <span className="absolute bottom-3 right-3 rounded-full bg-[#181A1B]/75 px-3 py-1 text-xs font-medium text-white">
              {safeIdx + 1} / {total}
            </span>
          </div>

          {total > 1 && (
            <div className="flex gap-2 overflow-x-auto bg-[#181A1B] p-3">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                    idx === safeIdx ? 'border-[#C8A97E] opacity-100' : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <img src={src} alt={`Miniatura ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Full Details, All Amenities & WhatsApp CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between overflow-y-auto p-5 sm:p-7">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A97E]">
                  Hasta {room.capacidad_personas} huéspedes · {room.configuracion_camas}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-medium text-[#181A1B]">
                  {room.nombre}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EAE5DC] bg-[#FAF8F5] text-[#181A1B] hover:bg-[#EAE5DC]"
              >
                <X size={17} />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#5C6266]">{room.descripcion}</p>

            <div className="mt-5 border-t border-[#EAE5DC] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#181A1B]">
                Qué ofrece esta habitación
              </p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-xs font-medium text-[#181A1B]">
                    {renderAmenityIcon(amenity)}
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#EAE5DC] pt-4">
            {settings.show_prices && room.precio_noche_ars > 0 && (
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#5C6266]">Tarifa por noche</span>
                <span className="text-xl font-bold tabular-nums text-[#181A1B]">
                  {formatRoomRate(room)}
                </span>
              </div>
            )}

            <a
              href={buildRoomConsultLink(room.nombre)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181A1B] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C8A97E] hover:text-[#181A1B]"
            >
              <WhatsappIcon className="h-4 w-4" />
              <span>Consultar esta habitación por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoomCard({
  room,
  onOpenDetail,
}: {
  room: RoomRecord;
  onOpenDetail: (room: RoomRecord) => void;
}) {
  const { settings, buildRoomConsultLink, formatRoomRate } = useHotelData();
  const [photoIndex, setPhotoIndex] = useState(0);

  const images = room.imagenes.length > 0 ? room.imagenes : ['/images/hotel/matrimonial-1.jpg'];
  const safeIndex = photoIndex < images.length ? photoIndex : 0;
  const totalPhotos = images.length;
  const activePhoto = images[safeIndex];
  const isUnavailable = room.estado === 'sin_disponibilidad';

  return (
    <article className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-auto flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-white transition-shadow hover:shadow-md">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenDetail(room)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(room);
          }
        }}
        className="cursor-pointer text-left"
      >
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
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIndex((p) => (p - 1 + totalPhotos) % totalPhotos);
                  }}
                  aria-label={`Foto anterior de ${room.nombre}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#181A1B]/70 text-white backdrop-blur-sm hover:bg-[#181A1B]"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIndex((p) => (p + 1) % totalPhotos);
                  }}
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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#5C6266]">
            <span className="inline-flex items-center gap-1 text-[#181A1B] font-semibold">
              <Users size={13} className="text-[#C8A97E]" aria-hidden="true" />
              Hasta {room.capacidad_personas}
            </span>
            <span>{room.configuracion_camas}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#181A1B] hover:text-[#C8A97E] transition-colors">
            {room.nombre}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#5C6266] line-clamp-3">{room.descripcion}</p>

          <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-[#EAE5DC] pt-4">
            {room.amenities.slice(0, 4).map((amenity) => (
              <li key={amenity} className="flex items-center gap-1.5 text-xs font-medium text-[#181A1B]">
                {renderAmenityIcon(amenity)}
                <span className="truncate">{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-2.5">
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

        <button
          type="button"
          onClick={() => onOpenDetail(room)}
          className="w-full cursor-pointer rounded-full border border-[#EAE5DC] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#181A1B] transition-colors hover:border-[#C8A97E]"
        >
          Ver fotos y qué ofrece
        </button>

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
  const { rooms, cms, loading } = useHotelData();
  const [selectedRoom, setSelectedRoom] = useState<RoomRecord | null>(null);
  const visibleRooms = rooms.filter((r) => r.estado !== 'pausada');

  return (
    <section id="habitaciones" className="scroll-mt-16 border-t border-[#EAE5DC] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
              {cms.rooms_eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A1B] sm:text-4xl">
              {cms.rooms_title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C6266]">
            {cms.rooms_subtitle}
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-[460px] animate-pulse rounded-[20px] border border-[#EAE5DC] bg-[#FAF8F5]" />
            ))}
          </div>
        ) : (
          <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
            {visibleRooms.map((room) => (
              <RoomCard key={room.id} room={room} onOpenDetail={setSelectedRoom} />
            ))}
          </div>
        )}
      </div>

      {selectedRoom && (
        <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      )}
    </section>
  );
}
