import { useState } from 'react';
import { Bath, ChevronLeft, ChevronRight, Sparkles, Tv, Users, Wifi } from 'lucide-react';
import { buildWhatsappUrl, hotelData, type RoomCategory, type RoomIconKey } from '../data/hotelData';
import { WhatsappIcon } from './WhatsappIcon';

function RoomAmenityIcon({ icon }: { icon: RoomIconKey }) {
  switch (icon) {
    case 'wifi':
      return <Wifi size={15} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
    case 'tv':
      return <Tv size={15} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={15} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
    case 'bath':
      return <Bath size={15} strokeWidth={1.7} className="shrink-0 text-[#C85A32]" aria-hidden="true" />;
  }
}

function RoomCard({ room }: { room: RoomCategory }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const totalPhotos = room.images.length;
  const activePhoto = room.images[photoIndex];

  const prevPhoto = () => setPhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  const nextPhoto = () => setPhotoIndex((prev) => (prev + 1) % totalPhotos);

  const roomWhatsappUrl = buildWhatsappUrl(
    `Hola Hotel DYD, quisiera consultar disponibilidad y tarifa para: ${room.name}.`
  );

  return (
    <article className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-auto flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#FAF8F5]">
      <div>
        {/* Gallery with photo indicator */}
        <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE4]">
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            loading="lazy"
            width={1200}
            height={896}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />

          {/* Gallery controls */}
          {totalPhotos > 1 && (
            <>
              <div className="absolute inset-x-2.5 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label={`Foto anterior de ${room.name}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2537]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#0F2537]"
                >
                  <ChevronLeft size={16} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label={`Siguiente foto de ${room.name}`}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2537]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#0F2537]"
                >
                  <ChevronRight size={16} strokeWidth={2} />
                </button>
              </div>

              {/* Photo indicator pills */}
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0F2537]/75 px-2.5 py-1 backdrop-blur-sm">
                {room.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    aria-label={`Ver foto ${idx + 1} de ${room.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === photoIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                  />
                ))}
                <span className="ml-1 text-[10px] font-medium text-white/90">
                  {photoIndex + 1}/{totalPhotos}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Room Copy & Amenities */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#0F2537]/70">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2537]">
              <Users size={14} strokeWidth={1.8} className="text-[#C85A32]" aria-hidden="true" />
              {room.capacityLabel}
            </span>
            <span>{room.bedConfig}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#0F2537]">
            {room.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">
            {room.description}
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#E2DBD0] pt-4">
            {room.amenities.map((amenity) => (
              <li key={amenity.label} className="flex items-center gap-2 text-xs font-medium text-[#0F2537]">
                <RoomAmenityIcon icon={amenity.icon} />
                <span>{amenity.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <a
          href={roomWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2537] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#C85A32]"
        >
          <WhatsappIcon className="h-4 w-4" />
          <span>Consultar esta habitación</span>
        </a>
      </div>
    </article>
  );
}

export function RoomsSection() {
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

        {/* Mobile touch carousel (snap-x snap-mandatory) / Desktop 3-col editorial grid */}
        <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {hotelData.rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
