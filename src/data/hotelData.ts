export type RoomIconKey = 'wifi' | 'tv' | 'sparkles' | 'bath';

export interface RoomCategory {
  id: string;
  name: string;
  capacityLabel: string;
  bedConfig: string;
  description: string;
  images: ReadonlyArray<{
    src: string;
    alt: string;
  }>;
  amenities: ReadonlyArray<{
    icon: RoomIconKey;
    label: string;
  }>;
}

export interface WalkingReference {
  place: string;
  time: string;
  detail: string;
}

export const hotelData = {
  brandName: 'HOTEL DYD · NECOCHEA',
  shortName: 'Hotel DYD',
  locationTag: 'VILLA DÍAZ VÉLEZ · NECOCHEA',
  hero: {
    headline: 'A 3 cuadras del mar, en el corazón de Villa Díaz Vélez.',
    subheadline:
      'Desayuno incluido todas las mañanas, atención las 24 horas y ubicación estratégica a pasos de la calle 83.',
    image: '/images/hotel/hero-arquitectura.webp',
    imageAlt:
      'Recepción y estar luminoso de Hotel DYD en Villa Díaz Vélez, Necochea',
  },
  contact: {
    address: 'Calle 77 N° 314',
    neighborhood: 'Villa Díaz Vélez',
    city: 'Necochea',
    province: 'Buenos Aires',
    postalCode: 'B7630',
    phoneDisplay: '+54 2262 61-4161',
    phoneHref: 'tel:+542262614161',
    whatsappNumber: '5492262614161',
    whatsappDisplay: '+54 2262 61-4161',
    defaultWhatsappMessage:
      'Hola Hotel DYD, quisiera consultar disponibilidad y tarifas en Necochea.',
  },
  schedule: {
    checkIn: '12:00 hs',
    checkOut: '10:30 hs',
    breakfastHours: '08:00 a 10:30 hs',
    reception: '24 horas',
  },
  maps: {
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina',
    embedUrl:
      'https://maps.google.com/maps?q=Calle%2077%20314%2C%20Necochea%2C%20Buenos%20Aires%2C%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  rooms: [
    {
      id: 'doble',
      name: 'Habitación Doble',
      capacityLabel: 'Hasta 2 huéspedes',
      bedConfig: 'Matrimonial o Twin',
      description:
        'Pensada para parejas o viajes de a dos. Silenciosa, luminosa y con ropa blanca de algodón renovada diariamente.',
      images: [
        {
          src: '/images/hotel/hab-doble.webp',
          alt: 'Habitación Doble de Hotel DYD con sommier y luz natural',
        },
        {
          src: '/images/hotel/desayuno-editorial.webp',
          alt: 'Desayuno continental incluido en la estadía',
        },
      ],
      amenities: [
        { icon: 'wifi', label: 'Wi-Fi en todo el hotel' },
        { icon: 'tv', label: 'TV pantalla plana' },
        { icon: 'sparkles', label: 'Ropa blanca incluida' },
        { icon: 'bath', label: 'Baño privado completo' },
      ],
    },
    {
      id: 'triple',
      name: 'Habitación Triple',
      capacityLabel: 'Hasta 3 huéspedes',
      bedConfig: '1 Matrimonial + 1 Individual',
      description:
        'Amplitud real para grupos de tres o familias chicas, con circulación cómoda y buena ventilación natural.',
      images: [
        {
          src: '/images/hotel/hab-triple.webp',
          alt: 'Habitación Triple luminosa de Hotel DYD en Necochea',
        },
        {
          src: '/images/hotel/hero-arquitectura.webp',
          alt: 'Áreas comunes y recepción 24 horas de Hotel DYD',
        },
      ],
      amenities: [
        { icon: 'wifi', label: 'Wi-Fi en todo el hotel' },
        { icon: 'tv', label: 'TV pantalla plana' },
        { icon: 'sparkles', label: 'Ropa blanca incluida' },
        { icon: 'bath', label: 'Baño privado completo' },
      ],
    },
    {
      id: 'cuadruple',
      name: 'Habitación Cuádruple / Familiar',
      capacityLabel: 'Hasta 4 huéspedes',
      bedConfig: 'Dormitorio + sector integrado',
      description:
        'Espacio generoso para familias que buscan comodidad cerca de la playa y el centro comercial de la villa.',
      images: [
        {
          src: '/images/hotel/hab-depto.webp',
          alt: 'Habitación Cuádruple Familiar de Hotel DYD',
        },
        {
          src: '/images/hotel/desayuno-editorial.webp',
          alt: 'Desayuno continental diario incluido para la familia',
        },
      ],
      amenities: [
        { icon: 'wifi', label: 'Wi-Fi en todo el hotel' },
        { icon: 'tv', label: 'TV pantalla plana' },
        { icon: 'sparkles', label: 'Ropa blanca incluida' },
        { icon: 'bath', label: 'Baño privado completo' },
      ],
    },
  ] as ReadonlyArray<RoomCategory>,
  services: {
    breakfast: {
      title: 'Desayuno incluido cada mañana',
      description:
        'Café, infusiones, medialunas frescas, tostadas, dulces y jugo servido todos los días de 08:00 a 10:30 hs.',
      image: '/images/hotel/desayuno-editorial.webp',
      imageAlt: 'Desayuno continental servido en Hotel DYD Necochea',
    },
    reception24: {
      title: 'Recepción las 24 hs',
      description:
        'Atención directa en mostrador durante todo el día y la noche para recibirte sin apuros y asistirte en tu estadía.',
    },
    beachDistance: {
      title: 'A 3 cuadras de la playa',
      description:
        'Caminata directa hacia el mar y la Rambla Municipal sin necesidad de usar el auto.',
    },
    calle83: {
      title: 'A pasos de calle 83',
      description:
        'Salida inmediata a restaurantes, cafeterías, heladerías y comercios de la zona peatonal.',
    },
    wifi: {
      title: 'Wi-Fi en todo el hotel',
      description:
        'Conexión gratuita y estable en todas las habitaciones y en el salón desayunador.',
    },
  },
  walkingReferences: [
    {
      place: 'Playa y Rambla Municipal',
      time: '4 min caminando',
      detail: '3 cuadras directas hacia la costa y bajada a los balnearios.',
    },
    {
      place: 'Peatonal Calle 83',
      time: '2 min caminando',
      detail: 'Centro comercial y gastronómico de Villa Díaz Vélez.',
    },
    {
      place: 'Parque Miguel Lillo',
      time: '12 min caminando',
      detail: 'Bosque costero de pinos y eucaliptos frente al mar.',
    },
  ] as ReadonlyArray<WalkingReference>,
} as const;

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${hotelData.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildAvailabilityMessage(params: {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}): string {
  const { checkIn, checkOut, guests } = params;
  const parts: string[] = ['Hola Hotel DYD, quisiera consultar disponibilidad en Necochea.'];
  if (checkIn) parts.push(`Ingreso: ${checkIn}.`);
  if (checkOut) parts.push(`Salida: ${checkOut}.`);
  if (guests) parts.push(`Huéspedes: ${guests} ${guests === 1 ? 'persona' : 'personas'}.`);
  return parts.join(' ');
}
