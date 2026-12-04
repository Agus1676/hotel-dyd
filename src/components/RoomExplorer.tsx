import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Users } from 'lucide-react';
import { buildRoomWhatsappUrl, hotelConfig } from '../config/hotelConfig';
import { AmenityIcon } from './AmenityIcon';

export function RoomExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rooms = hotelConfig.rooms;
  const activeRoom = rooms[selectedIndex];

  const selectRoom = (index: number, focusTab = false) => {
    setSelectedIndex(index);
    const target = tabRefs.current[index];
    if (target) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) {
        target.focus();
      }
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectRoom((selectedIndex + 1) % rooms.length, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectRoom((selectedIndex - 1 + rooms.length) % rooms.length, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectRoom(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectRoom(rooms.length - 1, true);
    }
  };

  return (
    <section
      id="habitaciones"
      className="scroll-mt-24 border-t border-[#DED9CE] bg-[#EAE4D7]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Single-Row Tab Selector */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#1F4E5F]">
              ALOJAMIENTO • CATEGORÍAS
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#16181D] sm:text-3xl lg:text-4xl">
              Espacios luminosos pensados para cada tipo de viaje.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#525866]">
            Seleccioná una tipología para explorar su distribución, equipamiento y consultar disponibilidad directa sin intermediarios.
          </p>
        </div>

        {/* Accessible single-row horizontal tablist */}
        <div
          role="tablist"
          aria-label="Tipologías de habitaciones"
          onKeyDown={handleTabKeyDown}
          className="no-scrollbar mt-8 flex overflow-x-auto border-b border-[#DED9CE] gap-2 sm:gap-6"
        >
          {rooms.map((room, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={room.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${room.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectRoom(index)}
                className="relative flex-none cursor-pointer px-3 sm:px-1 pb-3.5 pt-2 text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap text-[#525866] hover:text-[#16181D] aria-selected:text-[#1F4E5F]"
              >
                <span>{room.tabLabel}</span>
                {isSelected && (
                  <motion.span
                    layoutId="active-room-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 border-b-[3px] border-[#1F4E5F]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Active Room Panel */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeRoom.id}`}
          className="mt-8 sm:mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoom.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#DED9CE] bg-[#F7F7F5] p-4 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8"
            >
              {/* Room Photograph */}
              <div className="lg:col-span-7">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EAE4D7]">
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.imageAlt}
                    loading="lazy"
                    width={1080}
                    height={810}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Architectural specs pill */}
                  <div className="absolute bottom-3.5 left-3.5 flex flex-wrap items-center gap-2 rounded-lg border border-[#DED9CE]/90 bg-[#F7F7F5]/95 px-3 py-1.5 text-xs font-medium text-[#16181D] backdrop-blur-md">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 size={13} strokeWidth={1.7} className="text-[#1F4E5F]" aria-hidden="true" />
                      {activeRoom.surface}
                    </span>
                    <span className="text-[#DED9CE]" aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} strokeWidth={1.7} className="text-[#1F4E5F]" aria-hidden="true" />
                      {activeRoom.capacity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Room Details & Prefilled WhatsApp CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-md bg-[#EAE4D7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#1F4E5F]">
                    {activeRoom.bedSetup}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#16181D] sm:text-[1.65rem]">
                    {activeRoom.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-[#1F4E5F]">
                    {activeRoom.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                    {activeRoom.description}
                  </p>

                  {/* 4 Key Amenities */}
                  <ul className="mt-6 space-y-3 border-t border-[#DED9CE] pt-5" aria-label="Comodidades principales">
                    {activeRoom.amenities.map((amenity) => (
                      <li key={amenity.label} className="flex items-start gap-3 text-sm text-[#16181D]">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EAE4D7]/85 text-[#1F4E5F]">
                          <AmenityIcon name={amenity.icon} size={15} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{amenity.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#DED9CE]/70 flex flex-col gap-3">
                  {activeRoom.optionalRate && (
                    <p className="text-xs text-[#525866]">
                      {activeRoom.optionalRate} • Desayuno continental incluido
                    </p>
                  )}

                  <a
                    href={buildRoomWhatsappUrl(activeRoom.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F4E5F] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163844]"
                  >
                    <span>Consultar por esta habitación</span>
                    <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
