import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Car,
  Clock,
  Coffee,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Thermometer,
  Tv,
  Users,
  Wifi,
  X,
  type LucideIcon,
} from 'lucide-react';

// ============================================================================
// CONFIGURACIÓN CENTRALIZADA — HOTEL DYD (NECOCHEA)
// ============================================================================

interface RoomSpec {
  id: string;
  tabLabel: string;
  title: string;
  capacity: string;
  beds: string;
  surface: string;
  summary: string;
  image: string;
  imageAlt: string;
  features: ReadonlyArray<{
    icon: LucideIcon;
    label: string;
  }>;
}

interface ServiceCell {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

interface NearbyReference {
  title: string;
  distance: string;
  description: string;
}

const HOTEL_DATA = {
  brand: 'HOTEL DYD · NECOCHEA',
  address: 'Calle 77 N° 314',
  neighborhood: 'Villa Díaz Vélez',
  city: 'Necochea, Buenos Aires',
  phoneDisplay: '+54 2262 61-4161',
  phoneHref: 'tel:+542262614161',
  whatsappDigits: '5492262614161',
  defaultWhatsappMessage:
    'Hola Hotel DYD, quiero consultar disponibilidad y tarifas en Necochea.',
  checkIn: '12:00 hs',
  checkOut: '10:30 hs',
  reception: '24 hs',
  heroImage: '/images/hotel/hero-arquitectura.webp',
  heroImageAlt:
    'Recepción y estar principal de Hotel DYD en Villa Díaz Vélez, Necochea',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina',
  embedMapUrl:
    'https://maps.google.com/maps?q=Calle%2077%20314%2C%20Necochea%2C%20Buenos%20Aires%2C%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

const ROOMS: ReadonlyArray<RoomSpec> = [
  {
    id: 'doble-matrimonial',
    tabLabel: 'Doble Matrimonial',
    title: 'Habitación Doble Matrimonial',
    capacity: '2 personas',
    beds: '1 sommier matrimonial',
    surface: '22 m²',
    summary:
      'Habitación funcional para dos personas con buena entrada de luz natural, ropa blanca de algodón y escritorio de apoyo.',
    image: '/images/hotel/hab-doble.webp',
    imageAlt: 'Habitación Doble Matrimonial de Hotel DYD en Necochea',
    features: [
      { icon: Tv, label: 'TV pantalla plana por cable' },
      { icon: Wifi, label: 'Wi-Fi en toda la habitación' },
      { icon: Thermometer, label: 'Calefacción y ventilación' },
      { icon: Bath, label: 'Baño privado completo' },
    ],
  },
  {
    id: 'doble-twin',
    tabLabel: 'Doble Twin',
    title: 'Habitación Doble Twin',
    capacity: '2 personas',
    beds: '2 camas individuales',
    surface: '22 m²',
    summary:
      'Pensada para amigos, compañeros de viaje o estadías laborales, con dos camas individuales amplias y circulación cómoda.',
    image: '/images/hotel/hab-doble.webp',
    imageAlt: 'Habitación Doble Twin de Hotel DYD en Necochea',
    features: [
      { icon: BedDouble, label: 'Dos camas individuales independientes' },
      { icon: Wifi, label: 'Wi-Fi estable para trabajo o descanso' },
      { icon: Thermometer, label: 'Calefacción y ventilación natural' },
      { icon: Bath, label: 'Baño privado con ducha y ropa blanca' },
    ],
  },
  {
    id: 'triple',
    tabLabel: 'Triple',
    title: 'Habitación Triple',
    capacity: '3 personas',
    beds: '1 matrimonial + 1 individual',
    surface: '28 m²',
    summary:
      'Ambiente amplio para familias o grupos de tres huéspedes, sin camas improvisadas y con placard generoso para estadías de verano.',
    image: '/images/hotel/hab-triple.webp',
    imageAlt: 'Habitación Triple de Hotel DYD en Necochea',
    features: [
      { icon: Users, label: 'Distribución cómoda para 3 huéspedes' },
      { icon: Tv, label: 'TV pantalla plana y Wi-Fi sin cargo' },
      { icon: Thermometer, label: 'Calefacción y ventilación equilibrada' },
      { icon: Bath, label: 'Baño privado y limpieza diaria' },
    ],
  },
  {
    id: 'departamento-familiar',
    tabLabel: 'Departamento Familiar',
    title: 'Departamento Familiar',
    capacity: '4 personas',
    beds: 'Dormitorio + estar integrado',
    surface: '38 m²',
    summary:
      'Unidad amplia con sector de dormir y estar integrado para moverse con comodidad en familia, con desayuno y servicios incluidos.',
    image: '/images/hotel/hab-depto.webp',
    imageAlt: 'Departamento Familiar de Hotel DYD en Necochea',
    features: [
      { icon: Users, label: 'Capacidad real para 4 huéspedes' },
      { icon: Tv, label: 'Estar integrado con TV y Wi-Fi' },
      { icon: Thermometer, label: 'Calefacción y ventilación cruzada' },
      { icon: Bath, label: 'Baño privado amplio y ropa blanca' },
    ],
  },
];

const SERVICES: ReadonlyArray<ServiceCell> = [
  {
    id: 'desayuno',
    icon: Coffee,
    title: 'Desayuno diario',
    description: 'Café, infusiones, medialunas, tostadas y dulces servido cada mañana.',
  },
  {
    id: 'recepcion',
    icon: Clock,
    title: 'Recepción 24 hs',
    description: 'Atención permanente en mostrador para llegadas, salidas y consultas.',
  },
  {
    id: 'wifi',
    icon: Wifi,
    title: 'Wi-Fi en todo el hotel',
    description: 'Conectividad sin cargo en habitaciones, salón desayunador y áreas comunes.',
  },
  {
    id: 'cocheras',
    icon: Car,
    title: 'Cocheras sujetas a disponibilidad',
    description: 'Espacio de estacionamiento propio; consultá cupo al momento de reservar.',
  },
  {
    id: 'ropa-blanca',
    icon: Sparkles,
    title: 'Ropa blanca y limpieza diaria',
    description: 'Recambio cuidado de sábanas, toallones y mantenimiento diario de habitaciones.',
  },
  {
    id: 'ubicacion',
    icon: MapPin,
    title: 'Ubicación céntrica en la villa balnearia',
    description: 'En Calle 77 N° 314, a 3 cuadras de la playa y pasos de la calle 83.',
  },
];

const NEARBY_REFERENCES: ReadonlyArray<NearbyReference> = [
  {
    title: 'Playa y Rambla Municipal',
    distance: 'A 3 cuadras',
    description: 'Bajada directa al sector de balnearios de Villa Díaz Vélez y paseo costero.',
  },
  {
    title: 'Peatonal 83 y gastronomía',
    distance: 'A pasos',
    description: 'Zona comercial de la calle 83 con restaurantes, cafeterías, heladerías y comercios.',
  },
  {
    title: 'Parque Miguel Lillo',
    distance: 'Cercanía directa',
    description: 'Reserva forestal costera ideal para caminar, correr o recorrer en familia.',
  },
];

function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${HOTEL_DATA.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

function OfficialWhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.784 5.724-12.784 12.784 0 2.254.588 4.454 1.706 6.394L3.11 28.8l6.584-1.726a12.74 12.74 0 0 0 6.304 1.606h.006c7.058 0 12.786-5.726 12.786-12.786 0-3.416-1.33-6.628-3.746-9.046A12.702 12.702 0 0 0 16.004 3.2Zm0 23.322h-.004a10.59 10.59 0 0 1-5.402-1.478l-.388-.23-3.908 1.024 1.044-3.81-.252-.402a10.584 10.584 0 0 1-1.624-5.642c0-5.856 4.764-10.62 10.624-10.62 2.836 0 5.502 1.106 7.508 3.112a10.554 10.554 0 0 1 3.11 7.512c0 5.858-4.766 10.534-10.708 10.534Zm5.828-7.954c-.318-.16-1.89-.932-2.182-1.038-.294-.108-.506-.16-.72.16-.212.318-.824 1.038-1.01 1.252-.186.212-.372.24-.692.08-.318-.16-1.346-.496-2.564-1.582-.948-.846-1.588-1.89-1.774-2.21-.186-.318-.02-.492.14-.65.144-.144.318-.372.478-.558.16-.186.212-.318.318-.532.108-.212.054-.4-.026-.558-.08-.16-.72-1.732-.986-2.37-.26-.622-.524-.538-.72-.548l-.612-.01c-.212 0-.558.08-.852.4-.292.318-1.118 1.092-1.118 2.662 0 1.572 1.144 3.09 1.304 3.302.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.764.242 1.46.208 2.01.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.374Z" />
    </svg>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL MODULAR — HOTEL DYD
// ============================================================================

export function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string>(ROOMS[0].id);

  const activeRoom = ROOMS.find((room) => room.id === activeRoomId) ?? ROOMS[0];
  const defaultWhatsappHref = buildWhatsAppHref(HOTEL_DATA.defaultWhatsappMessage);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F2EFE9] text-[#11181C]">
      {/* 1. HEADER LIMPIO CON BARRA SUPERIOR INTEGRADA */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#D8D3C8] bg-[#F2EFE9]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-[#11181C]"
          >
            {HOTEL_DATA.brand}
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            <a
              href="#habitaciones"
              className="text-sm font-medium text-[#4B555B] hover:text-[#11181C] transition-colors"
            >
              Habitaciones
            </a>
            <a
              href="#servicios"
              className="text-sm font-medium text-[#4B555B] hover:text-[#11181C] transition-colors"
            >
              Servicios
            </a>
            <a
              href="#ubicacion"
              className="text-sm font-medium text-[#4B555B] hover:text-[#11181C] transition-colors"
            >
              Ubicación
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={defaultWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center bg-[#13262F] px-5 text-xs sm:text-sm font-semibold text-[#F2EFE9] transition-colors hover:bg-[#1E3A47] border border-[#13262F]"
            >
              Reservar
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#D8D3C8] bg-[#F2EFE9] text-[#11181C] hover:bg-[#E7E2D8] transition-colors md:hidden"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* DRAWER LATERAL MOBILE */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#11181C]/45 md:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              aria-label="Menú lateral"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-72 flex-col justify-between border-l border-[#D8D3C8] bg-[#F2EFE9] p-6 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D8D3C8] pb-4">
                  <span className="font-display text-sm font-bold tracking-[0.06em] text-[#11181C]">
                    HOTEL DYD
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Cerrar menú"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#D8D3C8] text-[#11181C]"
                  >
                    <X size={18} strokeWidth={1.8} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
                  <a
                    href="#habitaciones"
                    onClick={() => setDrawerOpen(false)}
                    className="py-3.5 text-sm font-medium text-[#11181C]"
                  >
                    Habitaciones
                  </a>
                  <a
                    href="#servicios"
                    onClick={() => setDrawerOpen(false)}
                    className="py-3.5 text-sm font-medium text-[#11181C]"
                  >
                    Servicios
                  </a>
                  <a
                    href="#ubicacion"
                    onClick={() => setDrawerOpen(false)}
                    className="py-3.5 text-sm font-medium text-[#11181C]"
                  >
                    Ubicación
                  </a>
                </nav>
              </div>

              <div className="border-t border-[#D8D3C8] pt-4 text-xs text-[#4B555B] space-y-1.5">
                <p className="font-semibold text-[#11181C]">{HOTEL_DATA.address}</p>
                <p>{HOTEL_DATA.neighborhood}, {HOTEL_DATA.city}</p>
                <a href={HOTEL_DATA.phoneHref} className="inline-block font-medium text-[#13262F] pt-1">
                  {HOTEL_DATA.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {/* 2. HERO PANORÁMICO ASIMÉTRICO (SIN TARJETAS NI BADGES FLOTANTES) */}
        <section id="inicio" className="border-b border-[#D8D3C8] bg-[#F2EFE9] pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D48C46]">
                  {HOTEL_DATA.neighborhood} · {HOTEL_DATA.city}
                </p>
                <h1 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#11181C] sm:text-5xl lg:text-[3.35rem]">
                  Tu estadía en Villa Díaz Vélez,
                  <br className="hidden sm:inline" /> a 3 cuadras del mar.
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base leading-relaxed text-[#4B555B]">
                  Atención las 24 horas, desayuno incluido todas las mañanas y ubicación directa a pasos de la zona comercial de la calle 83 en Necochea.
                </p>
              </div>
            </motion.div>

            {/* Imagen panorámica limpia + barra arquitectónica de 4 celdas */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              className="mt-8 border border-[#D8D3C8] bg-[#E8E3D9]"
            >
              <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  src={HOTEL_DATA.heroImage}
                  alt={HOTEL_DATA.heroImageAlt}
                  fetchPriority="high"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Barra arquitectónica de 4 celdas dividida por líneas verticales */}
              <div className="grid grid-cols-1 divide-y divide-[#D8D3C8] border-t border-[#D8D3C8] bg-[#F2EFE9] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                <div className="px-5 py-4 sm:border-r sm:border-b lg:border-b-0 lg:border-r-0 border-[#D8D3C8]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4B555B]">
                    Dirección
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#11181C]">
                    {HOTEL_DATA.address}
                  </p>
                </div>

                <div className="px-5 py-4 sm:border-b lg:border-b-0 border-[#D8D3C8]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4B555B]">
                    Check-in
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#11181C]">
                    {HOTEL_DATA.checkIn}
                  </p>
                </div>

                <div className="px-5 py-4 sm:border-r lg:border-r-0 border-[#D8D3C8]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4B555B]">
                    Recepción
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#11181C]">
                    {HOTEL_DATA.reception}
                  </p>
                </div>

                <div className="flex items-stretch">
                  <a
                    href={defaultWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-3 bg-[#13262F] px-5 py-4 text-sm font-semibold text-[#F2EFE9] transition-colors hover:bg-[#1E3A47]"
                  >
                    <span>Consultar disponibilidad</span>
                    <ArrowUpRight size={17} strokeWidth={1.8} className="text-[#D48C46]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. SELECTOR INTERACTIVO DE HABITACIONES (TABS + VISTA PREVIA) */}
        <section id="habitaciones" className="scroll-mt-16 border-b border-[#D8D3C8] bg-[#F2EFE9] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D48C46]">
                  Alojamiento
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#11181C] sm:text-3xl">
                  Habitaciones y Departamento
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#4B555B]">
                Elegí una categoría para revisar capacidad, equipamiento real y consultar tarifa directa por WhatsApp.
              </p>
            </div>

            {/* Pestañas horizontales */}
            <div
              role="tablist"
              aria-label="Categorías de habitaciones"
              className="no-scrollbar mt-8 flex overflow-x-auto border border-[#D8D3C8] bg-[#EAE5DC] divide-x divide-[#D8D3C8]"
            >
              {ROOMS.map((room) => {
                const isSelected = room.id === activeRoom.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    role="tab"
                    id={`tab-${room.id}`}
                    aria-selected={isSelected}
                    onClick={() => setActiveRoomId(room.id)}
                    className={`flex-none cursor-pointer px-5 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#13262F] text-[#F2EFE9]'
                        : 'bg-[#F2EFE9] text-[#4B555B] hover:text-[#11181C] hover:bg-[#EAE5DC]'
                    }`}
                  >
                    {room.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Ficha dividida en 2 bloques */}
            <div
              role="tabpanel"
              aria-labelledby={`tab-${activeRoom.id}`}
              className="mt-6 border border-[#D8D3C8] bg-[#F2EFE9]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-y lg:divide-y-0 divide-[#D8D3C8]"
                >
                  {/* Galería limpia a la izquierda */}
                  <div className="lg:col-span-7 bg-[#E8E3D9]">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={activeRoom.image}
                        alt={activeRoom.imageAlt}
                        loading="lazy"
                        width={1200}
                        height={896}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Ficha técnica a la derecha */}
                  <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-[#4B555B]">
                        <span>{activeRoom.capacity}</span>
                        <span aria-hidden="true">/</span>
                        <span>{activeRoom.surface}</span>
                        <span aria-hidden="true">/</span>
                        <span className="text-[#D48C46] font-semibold">{activeRoom.beds}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-[#11181C]">
                        {activeRoom.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#4B555B]">
                        {activeRoom.summary}
                      </p>

                      <ul className="mt-6 divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
                        {activeRoom.features.map((feat) => {
                          const Icon = feat.icon;
                          return (
                            <li key={feat.label} className="flex items-center gap-3 py-3 text-sm text-[#11181C]">
                              <Icon size={17} strokeWidth={1.7} className="shrink-0 text-[#13262F]" aria-hidden="true" />
                              <span>{feat.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <a
                        href={buildWhatsAppHref(
                          `Hola Hotel DYD, quiero consultar disponibilidad para: ${activeRoom.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#13262F] px-5 py-3.5 text-sm font-semibold text-[#F2EFE9] transition-colors hover:bg-[#1E3A47]"
                      >
                        <OfficialWhatsAppIcon className="h-4 w-4 text-[#D48C46]" />
                        <span>Consultar esta habitación por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 4. SERVICIOS E INFRAESTRUCTURA EN GRILLA DE 1PX */}
        <section id="servicios" className="scroll-mt-16 border-b border-[#D8D3C8] bg-[#F2EFE9] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D48C46]">
                Servicios e Infraestructura
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#11181C] sm:text-3xl">
                Prestaciones incluidas en tu estadía
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8D3C8]"
            >
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.id}
                    className="border-r border-b border-[#D8D3C8] bg-[#F2EFE9] p-6 sm:p-7"
                  >
                    <Icon size={20} strokeWidth={1.6} className="text-[#13262F]" aria-hidden="true" />
                    <h3 className="mt-5 font-display text-base font-bold text-[#11181C]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-snug text-[#4B555B]">
                      {service.description}
                    </p>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 5. UBICACIÓN REAL EN NECOCHEA + MAPA (FONDO #13262F) */}
        <section id="ubicacion" className="scroll-mt-16 bg-[#13262F] py-14 sm:py-20 text-[#F2EFE9]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D48C46]">
                    Ubicación en Necochea
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                    {HOTEL_DATA.address}, {HOTEL_DATA.neighborhood}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/75">
                    A 3 cuadras de la playa y a pasos de la zona comercial de la calle 83. Ubicación práctica para moverte caminando por la villa balnearia.
                  </p>

                  <ul className="mt-7 divide-y divide-[#F2EFE9]/15 border-y border-[#F2EFE9]/15">
                    {NEARBY_REFERENCES.map((ref) => (
                      <li key={ref.title} className="py-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-display text-sm sm:text-base font-semibold text-[#F2EFE9]">
                            {ref.title}
                          </span>
                          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#D48C46]">
                            {ref.distance}
                          </span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-[#F2EFE9]/70">
                          {ref.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <a
                    href={HOTEL_DATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D48C46] px-5 py-3 text-sm font-semibold text-[#F2EFE9] transition-colors hover:bg-[#D48C46] hover:text-[#11181C]"
                  >
                    <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>Abrir en Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-[320px] sm:h-[400px] lg:h-full lg:min-h-[420px] w-full border border-[#F2EFE9]/20 bg-[#0D1B22]">
                  <iframe
                    title="Mapa de Hotel DYD en Calle 77 N° 314, Necochea"
                    src={HOTEL_DATA.embedMapUrl}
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
      </main>

      {/* 6. FOOTER COMPACTO DE UNA SOLA FRANJA */}
      <footer className="border-t border-[#D8D3C8] bg-[#F2EFE9] text-[#11181C]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-[#4B555B] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-display font-bold tracking-[0.06em] text-[#11181C]">
              {HOTEL_DATA.brand}
            </span>
            <span>
              {HOTEL_DATA.address}, {HOTEL_DATA.neighborhood}
            </span>
            <a
              href={HOTEL_DATA.phoneHref}
              className="inline-flex items-center gap-1 font-medium text-[#11181C] hover:text-[#D48C46] transition-colors"
            >
              <Phone size={12} strokeWidth={1.8} aria-hidden="true" />
              {HOTEL_DATA.phoneDisplay}
            </a>
          </div>

          <p>© {new Date().getFullYear()} Hotel DYD Necochea. Check-in {HOTEL_DATA.checkIn} · Check-out {HOTEL_DATA.checkOut}.</p>
        </div>
      </footer>

      {/* BARRA INFERIOR FIJA EN MOBILE (SIN CÍRCULO FLOTANTE) */}
      <div className="sticky bottom-0 z-40 border-t border-[#D8D3C8] bg-[#F2EFE9] p-3 md:hidden">
        <a
          href={defaultWhatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2.5 bg-[#13262F] px-4 py-3 text-sm font-semibold text-[#F2EFE9]"
        >
          <OfficialWhatsAppIcon className="h-4 w-4 text-[#D48C46]" />
          <span>Consultar disponibilidad por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

export default App;
