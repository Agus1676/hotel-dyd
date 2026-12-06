-- ============================================================================
-- HOTEL DYD (Villa Díaz Vélez, Necochea) — Esquema PostgreSQL + Storage + RLS
-- Ejecutar completo en el SQL Editor de Supabase
-- ============================================================================

-- 1. Extensiones útiles
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Función genérica para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 3. Tabla: hotel_settings (fila única id = 1)
CREATE TABLE IF NOT EXISTS public.hotel_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hotel_name TEXT NOT NULL DEFAULT 'HOTEL DYD · NECOCHEA',
  whatsapp_number TEXT NOT NULL DEFAULT '+54 9 2262 61-4161',
  whatsapp_template TEXT NOT NULL DEFAULT 'Hola Hotel DYD, quisiera consultar disponibilidad en Necochea. Ingreso: {ingreso}. Salida: {salida}. Huéspedes: {huespedes}.',
  room_whatsapp_template TEXT NOT NULL DEFAULT 'Hola Hotel DYD, quisiera consultar disponibilidad y tarifa para: {habitacion}.',
  phone TEXT NOT NULL DEFAULT '+54 2262 61-4161',
  email TEXT NOT NULL DEFAULT 'reservas@hoteldydnecochea.com.ar',
  address TEXT NOT NULL DEFAULT 'Calle 77 N° 314, Villa Díaz Vélez, Necochea, Buenos Aires',
  checkin_time TEXT NOT NULL DEFAULT '12:00 hs',
  checkout_time TEXT NOT NULL DEFAULT '10:30 hs',
  hero_highlight TEXT NOT NULL DEFAULT 'A 3 cuadras del mar, en el corazón de Villa Díaz Vélez.',
  active_currency TEXT NOT NULL DEFAULT 'ARS' CHECK (active_currency IN ('ARS', 'USD')),
  show_prices BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_hotel_settings_updated_at ON public.hotel_settings;
CREATE TRIGGER trg_hotel_settings_updated_at
  BEFORE UPDATE ON public.hotel_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Tabla: rooms
CREATE TABLE IF NOT EXISTS public.rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL DEFAULT '',
  capacidad_personas INTEGER NOT NULL DEFAULT 2 CHECK (capacidad_personas >= 1 AND capacidad_personas <= 12),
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

CREATE INDEX IF NOT EXISTS idx_rooms_orden ON public.rooms (orden ASC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_rooms_estado ON public.rooms (estado);

DROP TRIGGER IF EXISTS trg_rooms_updated_at ON public.rooms;
CREATE TRIGGER trg_rooms_updated_at
  BEFORE UPDATE ON public.rooms
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Tabla: promotions
CREATE TABLE IF NOT EXISTS public.promotions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descripcion TEXT NOT NULL DEFAULT '',
  codigo_o_etiqueta TEXT NOT NULL DEFAULT '',
  descuento_texto TEXT NOT NULL DEFAULT '',
  activa BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_promotions_activa ON public.promotions (activa);

DROP TRIGGER IF EXISTS trg_promotions_updated_at ON public.promotions;
CREATE TRIGGER trg_promotions_updated_at
  BEFORE UPDATE ON public.promotions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Permisos de esquema y tablas para Data API (anon + authenticated)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.hotel_settings, public.rooms, public.promotions TO anon;
GRANT ALL ON public.hotel_settings, public.rooms, public.promotions TO authenticated;

-- 7. Row Level Security (RLS)
ALTER TABLE public.hotel_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;

-- Políticas hotel_settings
DROP POLICY IF EXISTS "Public can read hotel_settings" ON public.hotel_settings;
CREATE POLICY "Public can read hotel_settings"
  ON public.hotel_settings FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated can insert hotel_settings" ON public.hotel_settings;
CREATE POLICY "Authenticated can insert hotel_settings"
  ON public.hotel_settings FOR INSERT
  TO authenticated
  WITH CHECK (id = 1);

DROP POLICY IF EXISTS "Authenticated can update hotel_settings" ON public.hotel_settings;
CREATE POLICY "Authenticated can update hotel_settings"
  ON public.hotel_settings FOR UPDATE
  TO authenticated
  USING (id = 1)
  WITH CHECK (id = 1);

-- Políticas rooms
DROP POLICY IF EXISTS "Public can read rooms" ON public.rooms;
CREATE POLICY "Public can read rooms"
  ON public.rooms FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated can insert rooms" ON public.rooms;
CREATE POLICY "Authenticated can insert rooms"
  ON public.rooms FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can update rooms" ON public.rooms;
CREATE POLICY "Authenticated can update rooms"
  ON public.rooms FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can delete rooms" ON public.rooms;
CREATE POLICY "Authenticated can delete rooms"
  ON public.rooms FOR DELETE
  TO authenticated
  USING (true);

-- Políticas promotions
DROP POLICY IF EXISTS "Public can read promotions" ON public.promotions;
CREATE POLICY "Public can read promotions"
  ON public.promotions FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated can insert promotions" ON public.promotions;
CREATE POLICY "Authenticated can insert promotions"
  ON public.promotions FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can update promotions" ON public.promotions;
CREATE POLICY "Authenticated can update promotions"
  ON public.promotions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can delete promotions" ON public.promotions;
CREATE POLICY "Authenticated can delete promotions"
  ON public.promotions FOR DELETE
  TO authenticated
  USING (true);

-- 8. Storage Bucket: hotel-dy-media (público lectura, autenticado escritura/borrado)
INSERT INTO storage.buckets (id, name, public)
VALUES ('hotel-dy-media', 'hotel-dy-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public read hotel-dy-media" ON storage.objects;
CREATE POLICY "Public read hotel-dy-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'hotel-dy-media');

DROP POLICY IF EXISTS "Authenticated upload hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated upload hotel-dy-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'hotel-dy-media');

DROP POLICY IF EXISTS "Authenticated update hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated update hotel-dy-media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'hotel-dy-media')
  WITH CHECK (bucket_id = 'hotel-dy-media');

DROP POLICY IF EXISTS "Authenticated delete hotel-dy-media" ON storage.objects;
CREATE POLICY "Authenticated delete hotel-dy-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'hotel-dy-media');

-- 9. Datos iniciales (Seed idempotente)
INSERT INTO public.hotel_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.rooms (nombre, slug, descripcion, capacidad_personas, configuracion_camas, precio_noche_ars, precio_noche_usd, amenities, imagenes, estado, orden)
VALUES
  (
    'Habitación Doble',
    'habitacion-doble',
    'Pensada para parejas o viajes de a dos. Silenciosa, luminosa y con ropa blanca de algodón renovada diariamente.',
    2,
    'Matrimonial o Twin',
    75000,
    65,
    '["Desayuno incluido", "Wi-Fi", "TV", "Ropa blanca", "Baño privado", "Ventilador / Aire"]'::jsonb,
    '["/images/hotel/hab-doble.webp", "/images/hotel/desayuno-editorial.webp"]'::jsonb,
    'disponible',
    1
  ),
  (
    'Habitación Triple',
    'habitacion-triple',
    'Amplitud real para grupos de tres o familias chicas, con circulación cómoda y buena ventilación natural.',
    3,
    '1 Matrimonial + 1 Individual',
    98000,
    85,
    '["Desayuno incluido", "Wi-Fi", "TV", "Ropa blanca", "Baño privado", "Calefacción"]'::jsonb,
    '["/images/hotel/hab-triple.webp", "/images/hotel/hero-arquitectura.webp"]'::jsonb,
    'disponible',
    2
  ),
  (
    'Habitación Cuádruple / Familiar',
    'habitacion-cuadruple-familiar',
    'Espacio generoso para familias que buscan comodidad cerca de la playa y el centro comercial de la villa.',
    4,
    'Dormitorio + sector integrado',
    125000,
    110,
    '["Desayuno incluido", "Wi-Fi", "TV", "Ropa blanca", "Baño privado", "Frigobar"]'::jsonb,
    '["/images/hotel/hab-depto.webp", "/images/hotel/desayuno-editorial.webp"]'::jsonb,
    'disponible',
    3
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.promotions (titulo, descripcion, codigo_o_etiqueta, descuento_texto, activa)
SELECT
  '10% OFF abonando por transferencia',
  'Beneficio directo reservando por WhatsApp para estadías de 3 o más noches.',
  'TRANSFERENCIA',
  '10% OFF',
  FALSE
WHERE NOT EXISTS (SELECT 1 FROM public.promotions);
