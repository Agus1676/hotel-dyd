import { useEffect, useState, type FormEvent } from 'react';
import { Save, Upload } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { STORAGE_BUCKET, supabase } from '../../lib/supabase';
import type { CurrencyCode } from '../../types/hotel';
import { compressImageToWebP } from '../../utils/imageCompression';

function isValidInternationalWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return value.trim().startsWith('+') && digits.length >= 10 && digits.length <= 15;
}

export function SettingsPage() {
  const { settings, refresh } = useHotelData();
  const { showToast } = useToast();

  const [hotelName, setHotelName] = useState(settings.hotel_name);
  const [hotelSubtitle, setHotelSubtitle] = useState(settings.hotel_subtitle);
  const [logoUrl, setLogoUrl] = useState(settings.logo_url);
  const [faviconUrl, setFaviconUrl] = useState(settings.favicon_url);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsapp_number);
  const [whatsappTemplate, setWhatsappTemplate] = useState(settings.whatsapp_template);
  const [roomWhatsappTemplate, setRoomWhatsappTemplate] = useState(settings.room_whatsapp_template);
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);
  const [address, setAddress] = useState(settings.address);
  const [checkinTime, setCheckinTime] = useState(settings.checkin_time);
  const [checkoutTime, setCheckoutTime] = useState(settings.checkout_time);
  const [googleMapsUrl, setGoogleMapsUrl] = useState(settings.google_maps_url);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagram_url);
  const [activeCurrency, setActiveCurrency] = useState<CurrencyCode>(settings.active_currency);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setHotelName(settings.hotel_name);
    setHotelSubtitle(settings.hotel_subtitle);
    setLogoUrl(settings.logo_url);
    setFaviconUrl(settings.favicon_url);
    setWhatsappNumber(settings.whatsapp_number);
    setWhatsappTemplate(settings.whatsapp_template);
    setRoomWhatsappTemplate(settings.room_whatsapp_template);
    setPhone(settings.phone);
    setEmail(settings.email);
    setAddress(settings.address);
    setCheckinTime(settings.checkin_time);
    setCheckoutTime(settings.checkout_time);
    setGoogleMapsUrl(settings.google_maps_url);
    setInstagramUrl(settings.instagram_url);
    setActiveCurrency(settings.active_currency);
  }, [settings]);

  const handleUploadBrandAsset = async (file: File, target: 'logo' | 'favicon') => {
    if (!supabase) return;
    try {
      const compressed = await compressImageToWebP(file, 600, 0.88);
      const path = `brand/${target}-${Date.now()}.webp`;
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(path, compressed, { upsert: true, contentType: 'image/webp' });
      if (error) throw error;
      const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
      if (target === 'logo') setLogoUrl(data.publicUrl);
      else setFaviconUrl(data.publicUrl);
      showToast(`${target === 'logo' ? 'Logo' : 'Favicon'} subido (guardá los cambios)`);
    } catch {
      showToast('No se pudo subir el archivo', 'error');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    if (!isValidInternationalWhatsapp(whatsappNumber)) {
      showToast('Ingresá un WhatsApp internacional válido (+54 9 ...)', 'error');
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.from('hotel_settings').upsert({
        id: 1,
        hotel_name: hotelName.trim(),
        hotel_subtitle: hotelSubtitle.trim(),
        logo_url: logoUrl.trim(),
        favicon_url: faviconUrl.trim() || '/favicon.svg',
        whatsapp_number: whatsappNumber.trim(),
        whatsapp_template: whatsappTemplate.trim(),
        room_whatsapp_template: roomWhatsappTemplate.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        checkin_time: checkinTime.trim(),
        checkout_time: checkoutTime.trim(),
        google_maps_url: googleMapsUrl.trim(),
        instagram_url: instagramUrl.trim(),
        active_currency: activeCurrency,
      });

      if (error) throw error;
      showToast('Configuración guardada correctamente');
      await refresh();
    } catch {
      showToast('No se pudo guardar la configuración', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-medium text-[#181A1B]">
          Configuración General y WhatsApp
        </h1>
        <p className="mt-1 text-sm text-[#5C6266]">
          Editá marca, contacto, horarios, redes y plantillas dinámicas de WhatsApp.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-7 space-y-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Nombre del Hotel</span>
            <input
              type="text"
              required
              value={hotelName}
              onChange={(e) => setHotelName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Subtítulo</span>
            <input
              type="text"
              value={hotelSubtitle}
              onChange={(e) => setHotelSubtitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <div className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Logo (URL o subir)</span>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="Dejar vacío para logo tipográfico"
                className="flex-1 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
              />
              <label className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-[#181A1B] px-3 py-2 text-xs font-semibold text-white">
                <Upload size={13} />
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => e.target.files?.[0] && void handleUploadBrandAsset(e.target.files[0], 'logo')}
                />
              </label>
            </div>
          </div>

          <div className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Favicon (URL o subir)</span>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={faviconUrl}
                onChange={(e) => setFaviconUrl(e.target.value)}
                className="flex-1 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
              />
              <label className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-[#181A1B] px-3 py-2 text-xs font-semibold text-white">
                <Upload size={13} />
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => e.target.files?.[0] && void handleUploadBrandAsset(e.target.files[0], 'favicon')}
                />
              </label>
            </div>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">WhatsApp receptor (+54 9 ...)</span>
            <input
              type="text"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Teléfono alternativo</span>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Moneda activa</span>
            <select
              value={activeCurrency}
              onChange={(e) => setActiveCurrency(e.target.value as CurrencyCode)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            >
              <option value="ARS">Pesos Argentinos (ARS)</option>
              <option value="USD">Dólares (USD)</option>
            </select>
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold text-[#5C6266]">Dirección exacta</span>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Horario Check-in</span>
            <input
              type="text"
              required
              value={checkinTime}
              onChange={(e) => setCheckinTime(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Horario Check-out</span>
            <input
              type="text"
              required
              value={checkoutTime}
              onChange={(e) => setCheckoutTime(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Enlace Google Maps</span>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Instagram / Red social</span>
            <input
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
            />
          </label>
        </div>

        <div className="space-y-4 border-t border-[#EAE5DC] pt-5">
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">
              Plantilla WhatsApp del Cotizador
            </span>
            <textarea
              rows={2}
              value={whatsappTemplate}
              onChange={(e) => setWhatsappTemplate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
            <span className="mt-1 block text-[11px] text-[#5C6266]">
              Variables: <code>{'{habitacion}'}</code>, <code>{'{checkin}'}</code>,{' '}
              <code>{'{checkout}'}</code>, <code>{'{noches}'}</code>,{' '}
              <code>{'{huespedes}'}</code>, <code>{'{total}'}</code>
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">
              Plantilla WhatsApp por habitación
            </span>
            <input
              type="text"
              value={roomWhatsappTemplate}
              onChange={(e) => setRoomWhatsappTemplate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="flex justify-end border-t border-[#EAE5DC] pt-5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#181A1B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C8A97E] hover:text-[#181A1B] transition-colors disabled:opacity-60"
          >
            <Save size={15} />
            <span>{saving ? 'Guardando...' : 'Guardar configuración'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
