export type RoomStatus = 'disponible' | 'pausada' | 'sin_disponibilidad';
export type CurrencyCode = 'ARS' | 'USD';
export type PromotionType = 'codigo' | 'noches' | 'banner';

export interface HeroTabItem {
  id: string;
  code: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

export interface BentoCardItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export interface ServiceCmsItem {
  id: string;
  title: string;
  description: string;
  icon: 'coffee' | 'clock' | 'wifi' | 'map' | 'car' | 'sparkles';
}

export interface ExtraOptionItem {
  id: string;
  label: string;
  price_ars: number;
}

export interface WalkingReferenceItem {
  place: string;
  time: string;
  detail: string;
}

export interface CmsContent {
  hero_eyebrow: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_badge: string;
  hero_image: string;
  hero_tabs: HeroTabItem[];
  bento_eyebrow: string;
  bento_title: string;
  bento_cards: BentoCardItem[];
  rooms_eyebrow: string;
  rooms_title: string;
  rooms_subtitle: string;
  services_eyebrow: string;
  services_title: string;
  services_list: ServiceCmsItem[];
  gallery_eyebrow: string;
  gallery_title: string;
  gallery_images: string[];
  location_eyebrow: string;
  location_subtitle: string;
  walking_references: WalkingReferenceItem[];
  booking_policies: string;
  footer_tagline: string;
  extras: ExtraOptionItem[];
}

export interface HotelSettings {
  id: number;
  hotel_name: string;
  hotel_subtitle: string;
  logo_url: string;
  favicon_url: string;
  whatsapp_number: string;
  whatsapp_template: string;
  room_whatsapp_template: string;
  phone: string;
  email: string;
  address: string;
  checkin_time: string;
  checkout_time: string;
  google_maps_url: string;
  instagram_url: string;
  hero_highlight: string;
  active_currency: CurrencyCode;
  show_prices: boolean;
  cms_content?: Partial<CmsContent> | null;
  updated_at?: string;
}

export interface RoomRecord {
  id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  capacidad_personas: number;
  metros_cuadrados: number;
  configuracion_camas: string;
  precio_noche_ars: number;
  precio_noche_usd: number | null;
  amenities: string[];
  imagenes: string[];
  estado: RoomStatus;
  orden: number;
  created_at?: string;
  updated_at?: string;
}

export interface SeasonRecord {
  id: string;
  nombre: string;
  fecha_inicio: string;
  fecha_fin: string;
  multiplicador: number;
  activa: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PromotionRecord {
  id: string;
  titulo: string;
  descripcion: string;
  codigo_o_etiqueta: string;
  descuento_texto: string;
  tipo: PromotionType;
  porcentaje_descuento: number;
  min_noches: number;
  activa: boolean;
  created_at?: string;
  updated_at?: string;
}

export const AVAILABLE_AMENITIES = [
  'Desayuno artesanal incluido',
  'Wi-Fi',
  'TV pantalla plana',
  'Baño privado',
  'Ropa blanca',
  'Ventilador / Aire',
  'Calefacción',
  'Frigobar',
  'Cochera (sujeta a disp.)',
] as const;
