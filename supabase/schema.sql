-- ============================================================================
-- DYD HOTEL (Villa Díaz Vélez, Necochea) — Esquema Completo PostgreSQL + RLS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 1. Configuración General, WhatsApp, Redes y CMS completo (fila única id = 1)
CREATE TABLE IF NOT EXISTS public.hotel_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hotel_name TEXT NOT NULL DEFAULT 'DYD',
  hotel_subtitle TEXT NOT NULL DEFAULT 'HOTEL · NECOCHEA',
  logo_url TEXT NOT NULL DEFAULT '',
  favicon_url TEXT NOT NULL DEFAULT '/favicon.svg',
  whatsapp_number TEXT NOT NULL DEFAULT '+54 9 2262 61-4161',
  whatsapp_template TEXT NOT NULL DEFAULT 'Hola DYD Hotel, quiero consultar disponibilidad para {habitacion} del {checkin} al {checkout} ({noches} noches, {huespedes} huéspedes). Total estimado: {total}.',
  room_whatsapp_template TEXT NOT NULL DEFAULT 'Hola DYD Hotel, quisiera consultar disponibilidad y tarifa para: {habitacion}.',
  phone TEXT NOT NULL DEFAULT '+54 2262 61-4161',
  email TEXT NOT NULL DEFAULT 'reservas@hoteldydnecochea.com.ar',
  address TEXT NOT NULL DEFAULT 'Calle 77 N° 314, Villa Díaz Vélez, Necochea, Buenos Aires',
  checkin_time TEXT NOT NULL DEFAULT '12:00 hs',
  checkout_time TEXT NOT NULL DEFAULT '10:30 hs',
  google_maps_url TEXT NOT NULL DEFAULT 'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com/',
  hero_highlight TEXT NOT NULL DEFAULT 'A pasos del mar, en el corazón de Villa Díaz Vélez.',
  active_currency TEXT NOT NULL DEFAULT 'ARS' CHECK (active_currency IN ('ARS', 'USD')),
  show_prices BOOLEAN NOT NULL DEFAULT TRUE,
  cms_content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Asegurar columnas nuevas si la tabla ya existía
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS hotel_subtitle TEXT NOT NULL DEFAULT 'HOTEL · NECOCHEA';
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS logo_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS favicon_url TEXT NOT NULL DEFAULT '/favicon.svg';
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS google_maps_url TEXT NOT NULL DEFAULT 'https://www.google.com/maps/search/?api=1&query=Calle+77+314,+Necochea,+Provincia+de+Buenos+Aires,+Argentina';
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com/';
ALTER TABLE public.hotel_settings ADD COLUMN IF NOT EXISTS cms_content JSONB NOT NULL DEFAULT '{}'::jsonb;

DROP TRIGGER IF EXISTS trg_hotel_settings_updated_at ON public.hotel_settings;
CREATE TRIGGER trg_hotel_settings_updated_at
  BEFORE UPDATE ON public.hotel_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 2. Habitaciones
CREATE TABLE IF NOT EXISTS public.rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL DEFAULT '',
  capacidad_personas INTEGER NOT NULL DEFAULT 2 CHECK (capacidad_personas >= 1 AND capacidad_personas <= 12),
  metros_cuadrados INTEGER NOT NULL DEFAULT 24 CHECK (metros_cuadrados >= 8 AND metros_cuadrados <= 300),
  configuracion_camas TEXT NOT NULL DEFAULT 'Matrimonial o Twin',
  precio_noche_ars NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (precio_noche_ars >= 0),
  precio_noche_usd NUMERIC(12, 2) CHECK (precio_noche_usd IS NULL OR precio_noche_usd >= 0),
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  imagenes JSONB NOT NULL DEFAULT '[]'::jsonb,
  estado TEXT NOT NULL DEFAULT 'disponible' CHECK (estado IN ('disponible', 'pausada', 'sin_disponibilidad')),
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.rooms ADD COLUMN IF NOT EXISTS metros_cuadrados INTEGER NOT NULL DEFAULT 24;

CREATE INDEX IF NOT EXISTS idx_rooms_orden ON public.rooms (orden ASC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_rooms_estado ON public.rooms (estado);

DROP TRIGGER IF EXISTS trg_rooms_updated_at ON public.rooms;
CREATE TRIGGER trg_rooms_updated_at
  BEFORE UPDATE ON public.rooms
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Temporadas (Alta, Media, Baja, Fines de semana largos)
CREATE TABLE IF NOT EXISTS public.seasons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  multiplicador NUMERIC(5, 2) NOT NULL DEFAULT 1.00 CHECK (multiplicador > 0 AND multiplicador <= 5),
  activa BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_seasons_updated_at ON public.seasons;
CREATE TRIGGER trg_seasons_updated_at
  BEFORE UPDATE ON public.seasons
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Promociones y Descuentos (por cantidad de noches o código promocional)
CREATE TABLE IF NOT EXISTS public.promotions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descripcion TEXT NOT NULL DEFAULT '',
  codigo_o_etiqueta TEXT NOT NULL DEFAULT '',
  descuento_texto TEXT NOT NULL DEFAULT '',
  tipo TEXT NOT NULL DEFAULT 'codigo' CHECK (tipo IN ('codigo', 'noches', 'banner')),
  porcentaje_descuento NUMERIC(5, 2) NOT NULL DEFAULT 0 CHECK (porcentaje_descuento >= 0 AND porcentaje_descuento <= 90),
  min_noches INTEGER NOT NULL DEFAULT 1 CHECK (min_noches >= 1),
  activa BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.promotions ADD COLUMN IF NOT EXISTS tipo TEXT NOT NULL DEFAULT 'codigo';
ALTER TABLE public.promotions ADD COLUMN IF NOT EXISTS porcentaje_descuento NUMERIC(5, 2) NOT NULL DEFAULT 0;
ALTER TABLE public.promotions ADD COLUMN IF NOT EXISTS min_noches INTEGER NOT NULL DEFAULT 1;

CREATE INDEX IF NOT EXISTS idx_promotions_activa ON public.promotions (activa);

DROP TRIGGER IF EXISTS trg_promotions_updated_at ON public.promotions;
CREATE TRIGGER trg_promotions_updated_at
  BEFORE UPDATE ON public.promotions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Permisos Data API & RLS
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.hotel_settings, public.rooms, public.seasons, public.promotions TO anon;
GRANT ALL ON public.hotel_settings, public.rooms, public.seasons, public.promotions TO authenticated;

ALTER TABLE public.hotel_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;

-- Políticas hotel_settings
DROP POLICY IF EXISTS "Public can read hotel_settings" ON public.hotel_settings;
CREATE POLICY "Public can read hotel_settings" ON public.hotel_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Authenticated can insert hotel_settings" ON public.hotel_settings;
CREATE POLICY "Authenticated can insert hotel_settings" ON public.hotel_settings FOR INSERT TO authenticated WITH CHECK (id = 1);
DROP POLICY IF EXISTS "Authenticated can update hotel_settings" ON public.hotel_settings;
CREATE POLICY "Authenticated can update hotel_settings" ON public.hotel_settings FOR UPDATE TO authenticated USING (id = 1) WITH CHECK (id = 1);

-- Políticas rooms
DROP POLICY IF EXISTS "Public can read rooms" ON public.rooms;
CREATE POLICY "Public can read rooms" ON public.rooms FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Authenticated can insert rooms" ON public.rooms;
CREATE POLICY "Authenticated can insert rooms" ON public.rooms FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can update rooms" ON public.rooms;
CREATE POLICY "Authenticated can update rooms" ON public.rooms FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can delete rooms" ON public.rooms;
CREATE POLICY "Authenticated can delete rooms" ON public.rooms FOR DELETE TO authenticated USING (true);

-- Políticas seasons
DROP POLICY IF EXISTS "Public can read seasons" ON public.seasons;
CREATE POLICY "Public can read seasons" ON public.seasons FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Authenticated can insert seasons" ON public.seasons;
CREATE POLICY "Authenticated can insert seasons" ON public.seasons FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can update seasons" ON public.seasons;
CREATE POLICY "Authenticated can update seasons" ON public.seasons FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can delete seasons" ON public.seasons;
CREATE POLICY "Authenticated can delete seasons" ON public.seasons FOR DELETE TO authenticated USING (true);

-- Políticas promotions
DROP POLICY IF EXISTS "Public can read promotions" ON public.promotions;
CREATE POLICY "Public can read promotions" ON public.promotions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Authenticated can insert promotions" ON public.promotions;
CREATE POLICY "Authenticated can insert promotions" ON public.promotions FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can update promotions" ON public.promotions;
CREATE POLICY "Authenticated can update promotions" ON public.promotions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Authenticated can delete promotions" ON public.promotions;
CREATE POLICY "Authenticated can delete promotions" ON public.promotions FOR DELETE TO authenticated USING (true);

-- 6. Storage Bucket: hotel-dy-media
INSERT INTO storage.buckets (id, name, public)
VALUES ('hotel-dy-media', 'hotel-dy-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public read hotel-dy-media" ON storage.objects;
CREATE POLICY "Public read hotel-dy-media" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'hotel-dy-media');
DROP POLICY IF EXISTS "Authenticated upload hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated upload hotel-dy-media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'hotel-dy-media');
DROP POLICY IF EXISTS "Authenticated update hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated update hotel-dy-media" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'hotel-dy-media') WITH CHECK (bucket_id = 'hotel-dy-media');
DROP POLICY IF EXISTS "Authenticated delete hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated delete hotel-dy-media" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'hotel-dy-media');

-- 7. Seed inicial idempotente
INSERT INTO public.hotel_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.seasons (nombre, fecha_inicio, fecha_fin, multiplicador, activa)
SELECT 'Temporada Alta Verano', '2027-01-01', '2027-02-28', 1.25, TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.seasons);
