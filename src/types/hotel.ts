export type RoomStatus = 'disponible' | 'pausada' | 'sin_disponibilidad';
export type CurrencyCode = 'ARS' | 'USD';

export interface HotelSettings {
  id: number;
  hotel_name: string;
  whatsapp_number: string;
  whatsapp_template: string;
  room_whatsapp_template: string;
  phone: string;
  email: string;
  address: string;
  checkin_time: string;
  checkout_time: string;
  hero_highlight: string;
  active_currency: CurrencyCode;
  show_prices: boolean;
  updated_at?: string;
}

export interface RoomRecord {
  id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  capacidad_personas: number;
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

export interface PromotionRecord {
  id: string;
  titulo: string;
  descripcion: string;
  codigo_o_etiqueta: string;
  descuento_texto: string;
  activa: boolean;
  created_at?: string;
  updated_at?: string;
}

export const AVAILABLE_AMENITIES = [
  'Desayuno incluido',
  'Wi-Fi',
  'TV',
  'Baño privado',
  'Ropa blanca',
  'Ventilador / Aire',
  'Calefacción',
  'Frigobar',
  'Cochera (sujeta a disp.)',
] as const;
