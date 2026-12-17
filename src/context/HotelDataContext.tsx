import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_CMS_CONTENT,
  DEFAULT_ROOMS,
  DEFAULT_SEASONS,
  DEFAULT_SETTINGS,
} from '../data/hotelData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  CmsContent,
  HotelSettings,
  PromotionRecord,
  RoomRecord,
  SeasonRecord,
} from '../types/hotel';

interface QuoteCalculation {
  nights: number;
  seasonName: string | null;
  seasonMultiplier: number;
  baseTotalArs: number;
  discountPercent: number;
  discountLabel: string | null;
  extrasTotalArs: number;
  finalTotalArs: number;
}

interface HotelDataContextValue {
  settings: HotelSettings;
  cms: CmsContent;
  rooms: RoomRecord[];
  seasons: SeasonRecord[];
  promotions: PromotionRecord[];
  activePromotion: PromotionRecord | null;
  loading: boolean;
  refresh: () => Promise<void>;
  buildWhatsappLink: (message?: string) => string;
  buildQuoteWhatsappLink: (params: {
    roomName: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    guests: number;
    totalFormatted: string;
    extrasLabels?: string[];
  }) => string;
  buildRoomConsultLink: (roomName: string) => string;
  calculateQuote: (params: {
    room: RoomRecord;
    checkIn: string;
    checkOut: string;
    selectedExtraIds?: string[];
    promoCode?: string;
  }) => QuoteCalculation;
  formatArs: (amount: number) => string;
  formatRoomRate: (room: RoomRecord) => string;
}

const HotelDataContext = createContext<HotelDataContextValue | null>(null);

function normalizeWhatsappDigits(raw: string): string {
  return raw.replace(/\D/g, '') || '5492262614161';
}

export function HotelDataProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<HotelSettings>(DEFAULT_SETTINGS);
  const [rooms, setRooms] = useState<RoomRecord[]>(DEFAULT_ROOMS);
  const [seasons, setSeasons] = useState<SeasonRecord[]>(DEFAULT_SEASONS);
  const [promotions, setPromotions] = useState<PromotionRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const cms = useMemo<CmsContent>(() => {
    const raw = settings.cms_content ?? {};
    return {
      ...DEFAULT_CMS_CONTENT,
      ...raw,
      hero_tabs:
        Array.isArray(raw.hero_tabs) && raw.hero_tabs.length > 0
          ? raw.hero_tabs
          : DEFAULT_CMS_CONTENT.hero_tabs,
      bento_cards:
        Array.isArray(raw.bento_cards) && raw.bento_cards.length > 0
          ? raw.bento_cards
          : DEFAULT_CMS_CONTENT.bento_cards,
      services_list:
        Array.isArray(raw.services_list) && raw.services_list.length > 0
          ? raw.services_list
          : DEFAULT_CMS_CONTENT.services_list,
      gallery_images:
        Array.isArray(raw.gallery_images) && raw.gallery_images.length > 0
          ? raw.gallery_images
          : DEFAULT_CMS_CONTENT.gallery_images,
      walking_references:
        Array.isArray(raw.walking_references) && raw.walking_references.length > 0
          ? raw.walking_references
          : DEFAULT_CMS_CONTENT.walking_references,
      extras:
        Array.isArray(raw.extras) && raw.extras.length > 0
          ? raw.extras
          : DEFAULT_CMS_CONTENT.extras,
    };
  }, [settings.cms_content]);

  const refresh = useCallback(async () => {
    if (!supabase || !isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    try {
      const [settingsRes, roomsRes, seasonsRes, promosRes] = await Promise.all([
        supabase.from('hotel_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('rooms').select('*').order('orden', { ascending: true }),
        supabase.from('seasons').select('*').order('fecha_inicio', { ascending: true }),
        supabase.from('promotions').select('*').order('created_at', { ascending: false }),
      ]);

      if (settingsRes.data) {
        setSettings({ ...DEFAULT_SETTINGS, ...(settingsRes.data as HotelSettings) });
      }

      if (roomsRes.data && roomsRes.data.length > 0) {
        const normalized = (roomsRes.data as RoomRecord[]).map((r) => ({
          ...r,
          metros_cuadrados: Number(r.metros_cuadrados) || 24,
          precio_noche_ars: Number(r.precio_noche_ars) || 0,
          precio_noche_usd: r.precio_noche_usd !== null ? Number(r.precio_noche_usd) : null,
          amenities: Array.isArray(r.amenities) ? r.amenities : [],
          imagenes: Array.isArray(r.imagenes) ? r.imagenes : [],
        }));
        setRooms(normalized);
      }

      if (seasonsRes.data) {
        setSeasons(
          (seasonsRes.data as SeasonRecord[]).map((s) => ({
            ...s,
            multiplicador: Number(s.multiplicador) || 1,
          }))
        );
      }

      if (promosRes.data) {
        setPromotions(
          (promosRes.data as PromotionRecord[]).map((p) => ({
            ...p,
            porcentaje_descuento: Number(p.porcentaje_descuento) || 0,
            min_noches: Number(p.min_noches) || 1,
          }))
        );
      }
    } catch {
      // Keep fallback data silently
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (settings.favicon_url) {
      const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (link) link.href = settings.favicon_url;
    }
  }, [settings.favicon_url]);

  const activePromotion = promotions.find((p) => p.activa) ?? null;

  const formatArs = useCallback((amount: number) => {
    return `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(
      Math.round(amount)
    )}`;
  }, []);

  const formatRoomRate = useCallback(
    (room: RoomRecord) => {
      if (settings.active_currency === 'USD' && room.precio_noche_usd && room.precio_noche_usd > 0) {
        return `USD ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(
          room.precio_noche_usd
        )}`;
      }
      return formatArs(room.precio_noche_ars);
    },
    [formatArs, settings.active_currency]
  );

  const buildWhatsappLink = useCallback(
    (message?: string) => {
      const digits = normalizeWhatsappDigits(settings.whatsapp_number);
      const text =
        message ||
        `Hola ${settings.hotel_name} Hotel, quisiera consultar disponibilidad en Necochea.`;
      return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
    },
    [settings.hotel_name, settings.whatsapp_number]
  );

  const buildQuoteWhatsappLink = useCallback(
    ({
      roomName,
      checkIn,
      checkOut,
      nights,
      guests,
      totalFormatted,
      extrasLabels = [],
    }: {
      roomName: string;
      checkIn: string;
      checkOut: string;
      nights: number;
      guests: number;
      totalFormatted: string;
      extrasLabels?: string[];
    }) => {
      const template =
        settings.whatsapp_template ||
        DEFAULT_SETTINGS.whatsapp_template;
      let populated = template
        .replace('{habitacion}', roomName)
        .replace('{checkin}', checkIn)
        .replace('{ingreso}', checkIn)
        .replace('{checkout}', checkOut)
        .replace('{salida}', checkOut)
        .replace('{noches}', String(nights))
        .replace('{huespedes}', `${guests} ${guests === 1 ? 'persona' : 'personas'}`)
        .replace('{total}', totalFormatted);

      if (extrasLabels.length > 0) {
        populated += ` Extras: ${extrasLabels.join(', ')}.`;
      }
      return buildWhatsappLink(populated);
    },
    [buildWhatsappLink, settings.whatsapp_template]
  );

  const buildRoomConsultLink = useCallback(
    (roomName: string) => {
      const template =
        settings.room_whatsapp_template || DEFAULT_SETTINGS.room_whatsapp_template;
      return buildWhatsappLink(template.replace('{habitacion}', roomName));
    },
    [buildWhatsappLink, settings.room_whatsapp_template]
  );

  const calculateQuote = useCallback(
    ({
      room,
      checkIn,
      checkOut,
      selectedExtraIds = [],
      promoCode = '',
    }: {
      room: RoomRecord;
      checkIn: string;
      checkOut: string;
      selectedExtraIds?: string[];
      promoCode?: string;
    }): QuoteCalculation => {
      const start = new Date(`${checkIn}T12:00:00`);
      const end = new Date(`${checkOut}T12:00:00`);
      const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      const nights = Number.isFinite(diffDays) && diffDays > 0 ? diffDays : 1;

      const matchingSeason = seasons.find(
        (s) => s.activa && checkIn >= s.fecha_inicio && checkIn <= s.fecha_fin
      );
      const seasonMultiplier = matchingSeason ? matchingSeason.multiplicador : 1;
      const baseTotalArs = Math.round(room.precio_noche_ars * seasonMultiplier) * nights;

      // Best applicable automatic night discount or matching promo code
      let discountPercent = 0;
      let discountLabel: string | null = null;
      const cleanCode = promoCode.trim().toUpperCase();

      for (const promo of promotions) {
        if (!promo.activa || promo.porcentaje_descuento <= 0) continue;
        const matchesNights = promo.tipo === 'noches' && nights >= promo.min_noches;
        const matchesCode =
          promo.tipo === 'codigo' &&
          cleanCode.length > 0 &&
          promo.codigo_o_etiqueta.trim().toUpperCase() === cleanCode;

        if ((matchesNights || matchesCode) && promo.porcentaje_descuento > discountPercent) {
          discountPercent = promo.porcentaje_descuento;
          discountLabel = promo.titulo;
        }
      }

      const discountedRoomTotal = Math.round(baseTotalArs * (1 - discountPercent / 100));

      const extrasTotalArs = cms.extras
        .filter((e) => selectedExtraIds.includes(e.id))
        .reduce((acc, item) => {
          const isPerNight = item.label.toLowerCase().includes('noche');
          return acc + (isPerNight ? item.price_ars * nights : item.price_ars);
        }, 0);

      return {
        nights,
        seasonName: matchingSeason?.nombre ?? null,
        seasonMultiplier,
        baseTotalArs,
        discountPercent,
        discountLabel,
        extrasTotalArs,
        finalTotalArs: discountedRoomTotal + extrasTotalArs,
      };
    },
    [cms.extras, promotions, seasons]
  );

  return (
    <HotelDataContext.Provider
      value={{
        settings,
        cms,
        rooms,
        seasons,
        promotions,
        activePromotion,
        loading,
        refresh,
        buildWhatsappLink,
        buildQuoteWhatsappLink,
        buildRoomConsultLink,
        calculateQuote,
        formatArs,
        formatRoomRate,
      }}
    >
      {children}
    </HotelDataContext.Provider>
  );
}

export function useHotelData() {
  const ctx = useContext(HotelDataContext);
  if (!ctx) throw new Error('useHotelData debe usarse dentro de HotelDataProvider');
  return ctx;
}
