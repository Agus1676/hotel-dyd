import type { CmsContent, HotelSettings, RoomRecord, SeasonRecord } from '../types/hotel';

export const DEFAULT_CMS_CONTENT: CmsContent = {
  hero_eyebrow: 'VILLA DÍAZ VÉLEZ · NECOCHEA',
  hero_headline: 'Descanso real a pasos del mar y la Calle 83.',
  hero_subheadline:
    'Hospitalidad costera contemporánea con desayuno artesanal cada mañana, atención las 24 horas y tarifa directa sin comisiones.',
  hero_badge: '★ 4.9 · Tarifa directa sin comisiones',
  hero_image: '/images/hotel/patio-arriba.jpg',
  hero_tabs: [
    {
      id: 'suites',
      code: '01',
      label: 'Habitaciones',
      title: 'Habitaciones reales',
      description: 'Matrimonial, Quíntuple y Séxtuple con baño privado, TV y calefacción.',
      image: '/images/hotel/matrimonial-1.jpg',
    },
    {
      id: 'desayuno',
      code: '02',
      label: 'Desayuno',
      title: 'Salón Desayunador',
      description: 'Desayuno diario con café caliente, infusiones, medialunas, tostadas y jugos.',
      image: '/images/hotel/desayunador-real.jpg',
    },
    {
      id: 'patio',
      code: '03',
      label: 'Piscina',
      title: 'Piscina y Solárium',
      description: 'Terraza con reposeras de madera, pérgola y piscina descubierta.',
      image: '/images/hotel/piscina-solarium.jpg',
    },
  ],
  bento_eyebrow: 'NUESTROS ESPACIOS',
  bento_title: 'Arquitectura serena pensada para disfrutar Necochea sin apuros.',
  bento_cards: [
    {
      id: 'espacio-1',
      eyebrow: 'RECEPCIÓN & ESTAR',
      title: 'Llegar y sentirse en calma desde el primer minuto.',
      description: 'Atención personalizada las 24 hs en Villa Díaz Vélez, a 3 cuadras de la costa.',
      image: '/images/hotel/recepcion-real.jpg',
    },
    {
      id: 'espacio-2',
      eyebrow: 'DESAYUNADOR',
      title: 'Mañanas con café recién hecho y panadería fresca.',
      description: 'Incluido todos los días de 08:00 a 10:30 hs en nuestro salón desayunador.',
      image: '/images/hotel/desayunador-real.jpg',
    },
    {
      id: 'espacio-3',
      eyebrow: 'SOLÁRIUM & PISCINA',
      title: 'Reposeras al sol y piscina en planta alta.',
      description: 'Sector al aire libre con pérgola y reposeras de madera para descansar después de la playa.',
      image: '/images/hotel/piscina-solarium.jpg',
    },
  ],
  rooms_eyebrow: 'HABITACIONES & TARIFAS',
  rooms_title: 'Categorías para parejas y familias',
  rooms_subtitle:
    'Hacé clic en cualquier habitación para ver todas sus fotos y equipamiento. Desayuno diario y ropa blanca incluidos.',
  services_eyebrow: 'SERVICIOS & HOSPITALIDAD',
  services_title: 'Lo esencial resuelto con calidez y detalle.',
  services_list: [
    {
      id: 'desayuno',
      title: 'Desayuno artesanal incluido',
      description: 'Café, infusiones, medialunas, tostadas, dulces y frutas cada mañana.',
      icon: 'coffee',
    },
    {
      id: 'recepcion',
      title: 'Recepción las 24 hs',
      description: 'Atención presencial permanente para check-in flexible y consultas locales.',
      icon: 'clock',
    },
    {
      id: 'wifi',
      title: 'Wi-Fi de alta velocidad',
      description: 'Cobertura estable en habitaciones, salón desayunador y áreas comunes.',
      icon: 'wifi',
    },
    {
      id: 'ubicacion',
      title: 'A 3 cuadras del mar y Calle 83',
      description: 'Ubicación caminable hacia balnearios, restaurantes y Parque Miguel Lillo.',
      icon: 'map',
    },
    {
      id: 'cochera',
      title: 'Cochera cubierta opcional',
      description: 'Espacio de estacionamiento sujeto a disponibilidad al momento de reservar.',
      icon: 'car',
    },
    {
      id: 'limpieza',
      title: 'Ropa blanca y limpieza diaria',
      description: 'Sábanas de tacto suave, toallones y orden diario de habitaciones.',
      icon: 'sparkles',
    },
  ],
  gallery_eyebrow: 'GALERÍA',
  gallery_title: 'Recorré las instalaciones de DYD Hotel en Necochea.',
  gallery_images: [
    '/images/hotel/piscina-solarium.jpg',
    '/images/hotel/piscina-acceso.jpg',
    '/images/hotel/patio-arriba.jpg',
  ],
  location_eyebrow: 'UBICACIÓN',
  location_subtitle:
    'En Villa Díaz Vélez, a pasos de la playa y de la peatonal comercial de la Calle 83.',
  walking_references: [
    {
      place: 'Playa y Rambla Municipal',
      time: '4 min caminando',
      detail: '3 cuadras directas hacia los balnearios de Villa Díaz Vélez.',
    },
    {
      place: 'Peatonal Calle 83',
      time: '2 min caminando',
      detail: 'Zona comercial, cafeterías y restaurantes frente al paseo.',
    },
    {
      place: 'Parque Miguel Lillo',
      time: '12 min caminando',
      detail: 'Bosque costero de pinos y eucaliptos frente al mar.',
    },
  ],
  booking_policies:
    'Check-in desde las 12:00 hs · Check-out hasta las 10:30 hs. Consultá condiciones de cancelación flexible y medios de pago al confirmar por WhatsApp.',
  footer_tagline:
    'Hospitalidad costera contemporánea en Villa Díaz Vélez, a pasos de la playa y Calle 83.',
  extras: [
    { id: 'cochera', label: 'Cochera cubierta (por noche)', price_ars: 12000 },
    { id: 'late-checkout', label: 'Late check-out hasta 16 hs', price_ars: 25000 },
  ],
};

export const DEFAULT_SETTINGS: HotelSettings = {
  id: 1,
  hotel_name: 'DYD',
  hotel_subtitle: 'HOTEL · NECOCHEA',
  logo_url: '',
  favicon_url: '/favicon.svg',
  whatsapp_number: '+54 9 2262 61-4161',
  whatsapp_template:
    'Hola DYD Hotel, quiero consultar disponibilidad para {habitacion} del {checkin} al {checkout} ({noches} noches, {huespedes} huéspedes). Total estimado: {total}.',
  room_whatsapp_template:
    'Hola DYD Hotel, quisiera consultar disponibilidad y tarifa para: {habitacion}.',
  phone: '+54 2262 61-4161',
  email: 'reservas@hoteldydnecochea.com.ar',
  address: 'Calle 77 N° 314, Villa Díaz Vélez, Necochea, Buenos Aires',
  checkin_time: '12:00 hs',
  checkout_time: '10:30 hs',
  google_maps_url:
    'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina',
  instagram_url: 'https://instagram.com/',
  hero_highlight: DEFAULT_CMS_CONTENT.hero_headline,
  active_currency: 'ARS',
  show_prices: true,
  cms_content: DEFAULT_CMS_CONTENT,
};

export const DEFAULT_ROOMS: RoomRecord[] = [
  {
    id: 'doble',
    nombre: 'Habitación Matrimonial',
    slug: 'habitacion-doble',
    descripcion:
      'Luminosa habitación matrimonial con salida a patio balcón, TV pantalla plana, calefacción, ventilador, ropa blanca y baño privado completo.',
    capacidad_personas: 2,
    metros_cuadrados: 22,
    configuracion_camas: '1 Cama Matrimonial',
    precio_noche_ars: 100000,
    precio_noche_usd: 90,
    amenities: ['Desayuno artesanal incluido', 'Wi-Fi', 'TV pantalla plana', 'Baño privado', 'Calefacción'],
    imagenes: [
      '/images/hotel/matrimonial-1.jpg',
      '/images/hotel/matrimonial-2.jpg',
      '/images/hotel/matrimonial-bano.jpg',
    ],
    estado: 'disponible',
    orden: 1,
  },
  {
    id: 'triple',
    nombre: 'Habitación Triple',
    slug: 'habitacion-triple',
    descripcion:
      'Cómoda habitación triple con 1 cama matrimonial y 1 cama individual, TV pantalla plana, ventilador, calefacción, ropa blanca y baño privado completo.',
    capacidad_personas: 3,
    metros_cuadrados: 28,
    configuracion_camas: '1 Matrimonial + 1 Individual',
    precio_noche_ars: 130000,
    precio_noche_usd: 115,
    amenities: ['Desayuno artesanal incluido', 'Wi-Fi', 'TV pantalla plana', 'Baño privado', 'Calefacción'],
    imagenes: ['/images/hotel/triple-1.jpg', '/images/hotel/triple-bano.jpg'],
    estado: 'disponible',
    orden: 2,
  },
  {
    id: 'cuadruple',
    nombre: 'Habitación Cuádruple',
    slug: 'habitacion-cuadruple',
    descripcion:
      'Habitación amplia para 4 personas con cama matrimonial y camas individuales, TV pantalla plana, ventilador, calefacción, ropa blanca y baño privado completo.',
    capacidad_personas: 4,
    metros_cuadrados: 35,
    configuracion_camas: '1 Matrimonial + 2 Individuales',
    precio_noche_ars: 165000,
    precio_noche_usd: 145,
    amenities: ['Desayuno artesanal incluido', 'Wi-Fi', 'TV pantalla plana', 'Baño privado', 'Calefacción'],
    imagenes: ['/images/hotel/matrimonial-2.jpg', '/images/hotel/matrimonial-bano.jpg'],
    estado: 'disponible',
    orden: 3,
  },
  {
    id: 'quintuple',
    nombre: 'Habitación Quíntuple',
    slug: 'habitacion-quintuple',
    descripcion:
      'Amplia habitación familiar en dos ambientes comunicados con excelente luz natural. Cuenta con 1 cama matrimonial + 3 individuales, TV, ventilador, calefacción y baño privado.',
    capacidad_personas: 5,
    metros_cuadrados: 40,
    configuracion_camas: '1 Matrimonial + 3 Individuales',
    precio_noche_ars: 200000,
    precio_noche_usd: 175,
    amenities: ['Desayuno artesanal incluido', 'Wi-Fi', 'TV pantalla plana', 'Baño privado', 'Calefacción'],
    imagenes: [
      '/images/hotel/quintuple-1.jpg',
      '/images/hotel/quintuple-2.jpg',
      '/images/hotel/quintuple-bano.jpg',
    ],
    estado: 'disponible',
    orden: 4,
  },
  {
    id: 'sextuple',
    nombre: 'Habitación Séxtuple',
    slug: 'habitacion-sextuple',
    descripcion:
      'Unidad amplia en dos ambientes comunicados ideal para familias numerosas o grupos. Cuenta con 1 cama matrimonial + 4 individuales, TV, calefacción, ventilador y baño privado.',
    capacidad_personas: 6,
    metros_cuadrados: 45,
    configuracion_camas: '1 Matrimonial + 4 Individuales',
    precio_noche_ars: 200000,
    precio_noche_usd: 175,
    amenities: ['Desayuno artesanal incluido', 'Wi-Fi', 'TV pantalla plana', 'Baño privado', 'Calefacción'],
    imagenes: [
      '/images/hotel/sextuple-1.jpg',
      '/images/hotel/sextuple-2.jpg',
      '/images/hotel/sextuple-bano.jpg',
    ],
    estado: 'disponible',
    orden: 5,
  },
];

export const DEFAULT_SEASONS: SeasonRecord[] = [
  {
    id: 'temporada-alta',
    nombre: 'Temporada Alta Verano',
    fecha_inicio: '2027-01-01',
    fecha_fin: '2027-02-28',
    multiplicador: 1.25,
    activa: true,
  },
];

export const WALKING_REFERENCES = [
  {
    place: 'Playa y Rambla Municipal',
    time: '4 min caminando',
    detail: '3 cuadras directas hacia los balnearios de Villa Díaz Vélez.',
  },
  {
    place: 'Peatonal Calle 83',
    time: '2 min caminando',
    detail: 'Zona comercial, cafeterías y restaurantes frente al paseo.',
  },
  {
    place: 'Parque Miguel Lillo',
    time: '12 min caminando',
    detail: 'Bosque costero de pinos y eucaliptos frente al mar.',
  },
] as const;

export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Calle%2077%20314%2C%20Necochea%2C%20Buenos%20Aires%2C%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed';
