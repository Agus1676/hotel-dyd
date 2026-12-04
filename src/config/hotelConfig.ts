export type AmenityIconName =
  | 'bed'
  | 'wifi'
  | 'sun'
  | 'tv'
  | 'thermometer'
  | 'bath'
  | 'utensils'
  | 'users'
  | 'coffee'
  | 'car'
  | 'clock'
  | 'sparkles';

export interface RoomAmenity {
  icon: AmenityIconName;
  label: string;
}

export interface RoomOption {
  id: string;
  tabLabel: string;
  name: string;
  tagline: string;
  description: string;
  surface: string;
  capacity: string;
  bedSetup: string;
  optionalRate?: string;
  image: string;
  imageAlt: string;
  amenities: [RoomAmenity, RoomAmenity, RoomAmenity, RoomAmenity];
}

export interface BentoServiceItem {
  id: string;
  icon: AmenityIconName;
  title: string;
  subtitle: string;
  badge?: string;
}

export interface NearbyPoint {
  place: string;
  detail: string;
  time: string;
  mode: 'A pie' | 'En auto';
}

export interface HotelConfig {
  name: string;
  shortTagline: string;
  topBarLocation: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  heroBadges: {
    primary: { label: string; sublabel: string };
    secondary: { label: string; sublabel: string };
  };
  contact: {
    address: string;
    city: string;
    province: string;
    country: string;
    postalCode: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // E.164 digits without '+'
    whatsappDisplay: string;
    baseWhatsappMessage: string;
  };
  schedule: {
    checkIn: string;
    checkOut: string;
    reception: string;
  };
  coordinates: {
    lat: number;
    lng: number;
    googleMapsUrl: string;
    embedMapUrl: string;
  };
  rooms: RoomOption[];
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    editorialImage: string;
    editorialImageAlt: string;
    editorialCaption: {
      title: string;
      detail: string;
      hours: string;
    };
    services: BentoServiceItem[];
  };
  nearbyPoints: NearbyPoint[];
}

export const hotelConfig: HotelConfig = {
  name: 'HOTEL DYD',
  shortTagline: 'Arquitectura serena y descanso frente al ritmo de la costa.',
  topBarLocation: 'Necochea • Costa Atlántica',
  heroEyebrow: 'HOSPITALIDAD COSTERA • NECOCHEA',
  heroHeadline: 'Luz atlántica, calma interior y descanso real cerca del mar.',
  heroSubheadline:
    'En el corazón de Villa Díaz Vélez, combinamos habitaciones luminosas, desayuno fresco de mañana y atención cercana para disfrutar Necochea todo el año.',
  heroImage: '/images/hotel/hero-arquitectura.webp',
  heroImageAlt:
    'Recepción y estar luminoso de Hotel DYD en Necochea con madera clara, lino natural y luz de mañana',
  heroBadges: {
    primary: {
      label: 'A metros del mar',
      sublabel: '300 m de Playa de los Patos',
    },
    secondary: {
      label: 'Desayuno incluido',
      sublabel: 'Servido fresco cada mañana',
    },
  },
  contact: {
    address: 'Calle 77 N° 314',
    city: 'Necochea',
    province: 'Buenos Aires',
    country: 'Argentina',
    postalCode: 'B7630',
    phoneDisplay: '+54 2262 61-4161',
    phoneHref: 'tel:+542262614161',
    whatsappNumber: '5491144095048',
    whatsappDisplay: '+54 9 11 4409-5048',
    baseWhatsappMessage:
      'Hola Hotel DYD, quisiera consultar disponibilidad y tarifas para una estadía en Necochea.',
  },
  schedule: {
    checkIn: '12:00 hs',
    checkOut: '10:30 hs',
    reception: 'Atención las 24 hs',
  },
  coordinates: {
    lat: -38.58226,
    lng: -58.71558,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina',
    embedMapUrl:
      'https://maps.google.com/maps?q=Calle%2077%20314%2C%20Necochea%2C%20Buenos%20Aires%2C%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  rooms: [
    {
      id: 'doble',
      tabLabel: 'Doble Matrimonial / Twin',
      name: 'Habitación Doble Matrimonial / Twin',
      tagline: 'Equilibrio íntimo y luz natural para escapadas de a dos',
      description:
        'Diseñada para priorizar el silencio y el buen descanso luego de un día de playa. Cuenta con configuración matrimonial sommier Queen o dos camas Twin a elección, textiles de algodón puro y mobiliario en madera clara.',
      surface: '22 m²',
      capacity: '2 huéspedes',
      bedSetup: '1 Queen o 2 Twin',
      optionalRate: 'Tarifa directa sujeta a temporada',
      image: '/images/hotel/hab-doble.webp',
      imageAlt:
        'Habitación Doble Matrimonial minimalista con sábanas blancas, respaldo de madera clara y luz natural lateral',
      amenities: [
        { icon: 'bed', label: 'Sommier Queen o camas Twin con ropa blanca impecable' },
        { icon: 'sun', label: 'Ventanal exterior con cortinado blackout y luz natural' },
        { icon: 'wifi', label: 'Wi-Fi fibra óptica de alta velocidad y TV pantalla plana' },
        { icon: 'thermometer', label: 'Climatización y baño privado completo con secador' },
      ],
    },
    {
      id: 'triple',
      tabLabel: 'Triple Familiar',
      name: 'Habitación Triple Familiar',
      tagline: 'Amplitud serena y circulación cómoda para familias o amigos',
      description:
        'Un ambiente generoso y bien ventilado que integra cama matrimonial y cama individual sin resignar espacio de guardado ni comodidad. Ideal para estadías prolongadas en la costa bonaerense.',
      surface: '28 m²',
      capacity: '3 huéspedes',
      bedSetup: '1 Matrimonial + 1 Individual',
      optionalRate: 'Tarifa familiar preferencial directa',
      image: '/images/hotel/hab-triple.webp',
      imageAlt:
        'Habitación Triple Familiar amplia y luminosa con decoración contemporánea limpia en tonos piedra y arena',
      amenities: [
        { icon: 'users', label: 'Distribución amplia para hasta 3 personas sin camas adicionales' },
        { icon: 'sparkles', label: 'Ropa blanca hotelera y servicio diario de limpieza' },
        { icon: 'tv', label: 'Smart TV por cable y conectividad Wi-Fi estable en piso' },
        { icon: 'bath', label: 'Baño privado renovado con ducha de caudal constante' },
      ],
    },
    {
      id: 'departamento',
      tabLabel: 'Departamento Cuádruple',
      name: 'Departamento Cuádruple Familiar',
      tagline: 'Independencia, estar integrado y confort para grupos familiares',
      description:
        'Nuestra propuesta más amplia combina sector de descanso con un área de estar luminosa y descontracturada. Pensado para familias que valoran privacidad, orden visual y todos los servicios del hotel incluidos.',
      surface: '38 m²',
      capacity: '4 huéspedes',
      bedSetup: 'Dormitorio + Estar integrado',
      optionalRate: 'Estadías de verano y escapadas de año entero',
      image: '/images/hotel/hab-depto.webp',
      imageAlt:
        'Departamento Cuádruple Familiar en Hotel DYD con estar integrado, sofá claro y estética costera relajada',
      amenities: [
        { icon: 'utensils', label: 'Estar diario integrado con mesa auxiliar y equipamiento práctico' },
        { icon: 'bed', label: 'Capacidad real para 4 huéspedes con ropa de cama y toallones' },
        { icon: 'thermometer', label: 'Calefacción equilibrada y ventilación cruzada natural' },
        { icon: 'coffee', label: 'Desayuno continental completo incluido cada mañana' },
      ],
    },
  ],
  experience: {
    eyebrow: 'EXPERIENCIA Y SERVICIOS',
    title: 'Todo lo esencial, resuelto con calidez y sin artificios.',
    description:
      'Cuidamos cada detalle operativo para que tu única decisión del día sea caminar hacia la costa o recorrer el bosque del Parque Miguel Lillo.',
    editorialImage: '/images/hotel/desayuno-editorial.webp',
    editorialImageAlt:
      'Mesa de desayuno continental en Hotel DYD con café recién hecho, medialunas artesanales, tostadas y frutas frescas',
    editorialCaption: {
      title: 'Desayuno Continental de Mañana',
      detail:
        'Café caliente, infusiones, medialunas frescas, panificados tostados, dulces regionales, jugo y frutas de estación servidos en nuestro salón luminoso.',
      hours: 'Todos los días • 08:00 a 10:30 hs',
    },
    services: [
      {
        id: 'wifi',
        icon: 'wifi',
        title: 'Wi-Fi fibra óptica',
        subtitle: 'Conexión estable y gratuita en habitaciones y espacios comunes para trabajar o descansar.',
      },
      {
        id: 'cochera',
        icon: 'car',
        title: 'Cochera cubierta',
        subtitle: 'Resguardo práctico para tu vehículo dentro del predio. Sujeta a disponibilidad al reservar.',
        badge: 'Consultar cupo',
      },
      {
        id: 'atencion',
        icon: 'clock',
        title: 'Atención personalizada 24 hs',
        subtitle: 'Recepción permanente y recomendaciones locales sobre playas, clima y gastronomía en Necochea.',
      },
      {
        id: 'calefaccion',
        icon: 'thermometer',
        title: 'Calefacción y confort térmico',
        subtitle: 'Ambientes templados y acogedores tanto en temporada estival como en escapadas de otoño e invierno.',
      },
      {
        id: 'ropa-blanca',
        icon: 'sparkles',
        title: 'Ropa blanca y limpieza diaria',
        subtitle: 'Sábanas de tacto suave, toallones impecables y reposición cuidada durante toda tu estadía.',
      },
    ],
  },
  nearbyPoints: [
    {
      place: 'Playa de los Patos y Bajada al Mar',
      detail: 'Acceso directo a las playas amplias de arena suave características de Necochea.',
      time: '4 min',
      mode: 'A pie',
    },
    {
      place: 'Peatonal 83 y Polo Gastronómico',
      detail: 'Cafeterías, restaurantes de pesca local, heladerías clásicas y paseos comerciales.',
      time: '5 min',
      mode: 'A pie',
    },
    {
      place: 'Parque Miguel Lillo',
      detail: 'Más de 600 hectáreas de bosque costero de pinos y eucaliptos frente al Atlántico.',
      time: '12 min',
      mode: 'A pie',
    },
    {
      place: 'Puerto Quequén y Escollera Sur',
      detail: 'Paseo marítimo tradicional, avistaje de lobos marinos y vistas abiertas de la costa.',
      time: '8 min',
      mode: 'En auto',
    },
  ],
};

export function buildWhatsappUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? hotelConfig.contact.baseWhatsappMessage);
  return `https://wa.me/${hotelConfig.contact.whatsappNumber}?text=${text}`;
}

export function buildRoomWhatsappUrl(roomName: string): string {
  const message = `Hola Hotel DYD, quisiera consultar disponibilidad y tarifa para: ${roomName}.`;
  return buildWhatsappUrl(message);
}
