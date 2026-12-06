import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { hotelData } from '../data/hotelData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { HotelSettings, PromotionRecord, RoomRecord } from '../types/hotel';

const FALLBACK_SETTINGS: HotelSettings = {
  id: 1,
  hotel_name: hotelData.brandName,
  whatsapp_number: '+54 9 2262 61-4161',
  whatsapp_template:
    'Hola Hotel DYD, quisiera consultar disponibilidad en Necochea. Ingreso: {ingreso}. Salida: {salida}. Huéspedes: {huespedes}.',
  room_whatsapp_template:
    'Hola Hotel DYD, quisiera consultar disponibilidad y tarifa para: {habitacion}.',
  phone: hotelData.contact.phoneDisplay,
  email: 'reservas@hoteldydnecochea.com.ar',
  address: `${hotelData.contact.address}, ${hotelData.contact.neighborhood}, ${hotelData.contact.city}, ${hotelData.contact.province}`,
  checkin_time: hotelData.schedule.checkIn,
  checkout_time: hotelData.schedule.checkOut,
  hero_highlight: hotelData.hero.headline,
  active_currency: 'ARS',
  show_prices: true,
};

const FALLBACK_ROOMS: RoomRecord[] = hotelData.rooms.map((room, index) => ({
  id: room.id,
  nombre: room.name,
  slug: room.id,
  descripcion: room.description,
  capacidad_personas: index === 0 ? 2 : index === 1 ? 3 : 4,
  configuracion_camas: room.bedConfig,
  precio_noche_ars: index === 0 ? 75000 : index === 1 ? 98000 : 125000,
  precio_noche_usd: index === 0 ? 65 : index === 1 ? 85 : 110,
  amenities: ['Desayuno incluido', ...room.amenities.map((a) => a.label)],
  imagenes: room.images.map((img) => img.src),
  estado: 'disponible',
  orden: index + 1,
}));

interface HotelDataContextValue {
  settings: HotelSettings;
  rooms: RoomRecord[];
  promotions: PromotionRecord[];
  activePromotion: PromotionRecord | null;
  loading: boolean;
  usingFallback: boolean;
  refresh: () => Promise<void>;
  buildWhatsappLink: (message?: string) => string;
  buildHeroAvailabilityLink: (params: {
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => string;
  buildRoomConsultLink: (roomName: string) => string;
  formatRate: (ars: number, usd: number | null) => string;
}

const HotelDataContext = createContext<HotelDataContextValue | null>(null);

export function normalizeWhatsappDigits(raw: string): string {
  return raw.replace(/\D/g, '') || hotelData.contact.whatsappNumber;
}

export function HotelDataProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<HotelSettings>(FALLBACK_SETTINGS);
  const [rooms, setRooms] = useState<RoomRecord[]>(FALLBACK_ROOMS);
  const [promotions, setPromotions] = useState<PromotionRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [usingFallback, setUsingFallback] = useState<boolean>(!isSupabaseConfigured);

  const refresh = useCallback(async () => {
    if (!supabase || !isSupabaseConfigured) {
      setLoading(false);
      setUsingFallback(true);
      return;
    }

    try {
      const [settingsRes, roomsRes, promosRes] = await Promise.all([
        supabase.from('hotel_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('rooms').select('*').order('orden', { ascending: true }),
        supabase.from('promotions').select('*').order('created_at', { ascending: false }),
      ]);

      let fallbackFlag = false;

      if (settingsRes.data) {
        setSettings(settingsRes.data as HotelSettings);
      } else {
        fallbackFlag = true;
      }

      if (roomsRes.data && roomsRes.data.length > 0) {
        const normalizedRooms = (roomsRes.data as RoomRecord[]).map((r) => ({
          ...r,
          precio_noche_ars: Number(r.precio_noche_ars) || 0,
          precio_noche_usd: r.precio_noche_usd !== null ? Number(r.precio_noche_usd) : null,
          amenities: Array.isArray(r.amenities) ? r.amenities : [],
          imagenes: Array.isArray(r.imagenes) ? r.imagenes : [],
        }));
        setRooms(normalizedRooms);
      } else {
        fallbackFlag = true;
      }

      if (promosRes.data) {
        setPromotions(promosRes.data as PromotionRecord[]);
      }

      setUsingFallback(fallbackFlag);
    } catch {
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const activePromotion = promotions.find((p) => p.activa) ?? null;

  const buildWhatsappLink = useCallback(
    (message?: string) => {
      const digits = normalizeWhatsappDigits(settings.whatsapp_number);
      const text = message || hotelData.contact.defaultWhatsappMessage;
      return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
    },
    [settings.whatsapp_number]
  );

  const buildHeroAvailabilityLink = useCallback(
    ({ checkIn, checkOut, guests }: { checkIn: string; checkOut: string; guests: number }) => {
      const template =
        settings.whatsapp_template ||
        'Hola Hotel DYD, quisiera consultar disponibilidad. Ingreso: {ingreso}. Salida: {salida}. Huéspedes: {huespedes}.';
      const populated = template
        .replace('{ingreso}', checkIn)
        .replace('{salida}', checkOut)
        .replace('{huespedes}', `${guests} ${guests === 1 ? 'persona' : 'personas'}`);
      return buildWhatsappLink(populated);
    },
    [buildWhatsappLink, settings.whatsapp_template]
  );

  const buildRoomConsultLink = useCallback(
    (roomName: string) => {
      const template =
        settings.room_whatsapp_template ||
        'Hola Hotel DYD, quisiera consultar disponibilidad y tarifa para: {habitacion}.';
      return buildWhatsappLink(template.replace('{habitacion}', roomName));
    },
    [buildWhatsappLink, settings.room_whatsapp_template]
  );

  const formatRate = useCallback(
    (ars: number, usd: number | null) => {
      if (settings.active_currency === 'USD' && usd !== null && usd > 0) {
        return `USD ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(usd)}`;
      }
      return `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(ars)}`;
    },
    [settings.active_currency]
  );

  return (
    <HotelDataContext.Provider
      value={{
        settings,
        rooms,
        promotions,
        activePromotion,
        loading,
        usingFallback,
        refresh,
        buildWhatsappLink,
        buildHeroAvailabilityLink,
        buildRoomConsultLink,
        formatRate,
      }}
    >
      {children}
    </HotelDataContext.Provider>
  );
}

export function useHotelData() {
  const ctx = useContext(HotelDataContext);
  if (!ctx) {
    throw new Error('useHotelData debe usarse dentro de HotelDataProvider');
  }
  return ctx;
}
