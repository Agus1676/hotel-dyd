import { useEffect, useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';
import type { CurrencyCode } from '../../types/hotel';

function isValidInternationalWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return value.trim().startsWith('+') && digits.length >= 10 && digits.length <= 15;
}

export function SettingsPage() {
  const { settings, refresh } = useHotelData();
  const { showToast } = useToast();

  const [hotelName, setHotelName] = useState(settings.hotel_name);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsapp_number);
  const [whatsappTemplate, setWhatsappTemplate] = useState(settings.whatsapp_template);
  const [roomWhatsappTemplate, setRoomWhatsappTemplate] = useState(
    settings.room_whatsapp_template
  );
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);
  const [address, setAddress] = useState(settings.address);
  const [checkinTime, setCheckinTime] = useState(settings.checkin_time);
  const [checkoutTime, setCheckoutTime] = useState(settings.checkout_time);
  const [heroHighlight, setHeroHighlight] = useState(settings.hero_highlight);
  const [activeCurrency, setActiveCurrency] = useState<CurrencyCode>(settings.active_currency);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setHotelName(settings.hotel_name);
    setWhatsappNumber(settings.whatsapp_number);
    setWhatsappTemplate(settings.whatsapp_template);
    setRoomWhatsappTemplate(settings.room_whatsapp_template);
    setPhone(settings.phone);
    setEmail(settings.email);
    setAddress(settings.address);
    setCheckinTime(settings.checkin_time);
    setCheckoutTime(settings.checkout_time);
    setHeroHighlight(settings.hero_highlight);
    setActiveCurrency(settings.active_currency);
  }, [settings]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    if (!isValidInternationalWhatsapp(whatsappNumber)) {
      showToast(
        'Ingresá un WhatsApp internacional válido comenzando con +54 9 ...',
        'error'
      );
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from('hotel_settings')
        .upsert({
          id: 1,
          hotel_name: hotelName.trim(),
          whatsapp_number: whatsappNumber.trim(),
          whatsapp_template: whatsappTemplate.trim(),
          room_whatsapp_template: roomWhatsappTemplate.trim(),
          phone: phone.trim(),
          email: email.trim(),
          address: address.trim(),
          checkin_time: checkinTime.trim(),
          checkout_time: checkoutTime.trim(),
          hero_highlight: heroHighlight.trim(),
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
        <h1 className="font-sans text-2xl font-bold text-[#0F2537]">
          Configuración General y WhatsApp
        </h1>
        <p className="mt-1 text-sm text-[#0F2537]/70">
          Actualizá los datos de contacto, horarios y mensajes automáticos sin tocar código.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:p-7 space-y-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              WhatsApp oficial de recepción (+54 9 ...)
            </span>
            <input
              type="text"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+54 9 2262 61-4161"
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Teléfono fijo / alternativo
            </span>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Email de contacto
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Moneda principal en la web
            </span>
            <select
              value={activeCurrency}
              onChange={(e) => setActiveCurrency(e.target.value as CurrencyCode)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            >
              <option value="ARS">Pesos Argentinos (ARS)</option>
              <option value="USD">Dólares (USD)</option>
            </select>
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Dirección exacta en Villa Díaz Vélez
            </span>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Horario Check-in
            </span>
            <input
              type="text"
              required
              value={checkinTime}
              onChange={(e) => setCheckinTime(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Horario Check-out
            </span>
            <input
              type="text"
              required
              value={checkoutTime}
              onChange={(e) => setCheckoutTime(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>
        </div>

        <div className="space-y-4 border-t border-[#E5E0D8] pt-5">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Titular destacado del Hero
            </span>
            <input
              type="text"
              required
              value={heroHighlight}
              onChange={(e) => setHeroHighlight(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Plantilla WhatsApp del buscador rápido
            </span>
            <textarea
              rows={2}
              value={whatsappTemplate}
              onChange={(e) => setWhatsappTemplate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
            <span className="mt-1 block text-[11px] text-[#0F2537]/60">
              Variables disponibles: <code>{'{ingreso}'}</code>, <code>{'{salida}'}</code>,{' '}
              <code>{'{huespedes}'}</code>
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Plantilla WhatsApp por habitación
            </span>
            <input
              type="text"
              value={roomWhatsappTemplate}
              onChange={(e) => setRoomWhatsappTemplate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
            <span className="mt-1 block text-[11px] text-[#0F2537]/60">
              Variable disponible: <code>{'{habitacion}'}</code>
            </span>
          </label>
        </div>

        <div className="flex justify-end border-t border-[#E5E0D8] pt-5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A94724] disabled:opacity-60 cursor-pointer"
          >
            <Save size={16} aria-hidden="true" />
            <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
