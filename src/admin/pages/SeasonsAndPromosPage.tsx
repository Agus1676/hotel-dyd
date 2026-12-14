import { useState, type FormEvent } from 'react';
import { CalendarRange, Plus, Tag, Trash2 } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';
import type { PromotionRecord, PromotionType, SeasonRecord } from '../../types/hotel';

export function SeasonsAndPromosPage() {
  const { seasons, promotions, refresh } = useHotelData();
  const { showToast } = useToast();

  // Season form
  const [seasonName, setSeasonName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [multiplier, setMultiplier] = useState('1.25');
  const [savingSeason, setSavingSeason] = useState(false);

  // Discount / Promo form
  const [promoTitle, setPromoTitle] = useState('');
  const [promoDesc, setPromoDesc] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoType, setPromoType] = useState<PromotionType>('codigo');
  const [promoPercent, setPromoPercent] = useState('10');
  const [minNights, setMinNights] = useState('3');
  const [savingPromo, setSavingPromo] = useState(false);

  const handleCreateSeason = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !seasonName.trim()) return;
    setSavingSeason(true);
    try {
      const { error } = await supabase.from('seasons').insert({
        nombre: seasonName.trim(),
        fecha_inicio: startDate,
        fecha_fin: endDate,
        multiplicador: Number(multiplier) || 1,
        activa: true,
      });
      if (error) throw error;
      setSeasonName('');
      setStartDate('');
      setEndDate('');
      showToast('Temporada creada');
      await refresh();
    } catch {
      showToast('Error al crear temporada', 'error');
    } finally {
      setSavingSeason(false);
    }
  };

  const toggleSeason = async (s: SeasonRecord) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('seasons')
      .update({ activa: !s.activa })
      .eq('id', s.id);
    if (!error) {
      showToast('Temporada actualizada');
      await refresh();
    }
  };

  const deleteSeason = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('seasons').delete().eq('id', id);
    if (!error) {
      showToast('Temporada eliminada');
      await refresh();
    }
  };

  const handleCreatePromo = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !promoTitle.trim()) return;
    setSavingPromo(true);
    try {
      const pct = Number(promoPercent) || 0;
      const { error } = await supabase.from('promotions').insert({
        titulo: promoTitle.trim(),
        descripcion: promoDesc.trim(),
        codigo_o_etiqueta: promoCode.trim().toUpperCase(),
        descuento_texto: pct > 0 ? `${pct}% OFF` : promoCode.trim().toUpperCase(),
        tipo: promoType,
        porcentaje_descuento: pct,
        min_noches: Number(minNights) || 1,
        activa: true,
      });
      if (error) throw error;
      setPromoTitle('');
      setPromoDesc('');
      setPromoCode('');
      showToast('Descuento / promoción publicada');
      await refresh();
    } catch {
      showToast('Error al crear promoción', 'error');
    } finally {
      setSavingPromo(false);
    }
  };

  const togglePromo = async (p: PromotionRecord) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('promotions')
      .update({ activa: !p.activa })
      .eq('id', p.id);
    if (!error) {
      showToast('Promoción actualizada');
      await refresh();
    }
  };

  const deletePromo = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('promotions').delete().eq('id', id);
    if (!error) {
      showToast('Promoción eliminada');
      await refresh();
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-medium text-[#181A1B]">
          Temporadas y Descuentos
        </h1>
        <p className="mt-1 text-sm text-[#5C6266]">
          Definí rangos de fechas con tarifas especiales y reglas de descuento automático o por código.
        </p>
      </div>

      {/* SEASONS */}
      <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <CalendarRange size={19} className="text-[#C8A97E]" />
          <h2 className="text-base font-bold text-[#181A1B]">Temporadas por fechas</h2>
        </div>

        <form onSubmit={handleCreateSeason} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <label className="block lg:col-span-2">
            <span className="text-xs font-semibold text-[#5C6266]">Nombre</span>
            <input
              type="text"
              required
              value={seasonName}
              onChange={(e) => setSeasonName(e.target.value)}
              placeholder="Ej: Fin de semana largo / Enero"
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Desde</span>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Hasta</span>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
            />
          </label>
          <div className="flex items-end gap-2">
            <label className="flex-1">
              <span className="text-xs font-semibold text-[#5C6266]">Multiplicador</span>
              <input
                type="number"
                step="0.05"
                min="0.5"
                max="3"
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <button
              type="submit"
              disabled={savingSeason}
              className="rounded-xl bg-[#181A1B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C8A97E] hover:text-[#181A1B] cursor-pointer"
            >
              <Plus size={16} />
            </button>
          </div>
        </form>

        <div className="divide-y divide-[#EAE5DC] border-t border-[#EAE5DC]">
          {seasons.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <p className="font-semibold text-[#181A1B]">{s.nombre}</p>
                <p className="text-xs text-[#5C6266] tabular-nums">
                  {s.fecha_inicio} al {s.fecha_fin} · Factor ×{s.multiplicador}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void toggleSeason(s)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    s.activa ? 'bg-emerald-600 text-white' : 'border border-[#EAE5DC] bg-[#FAF8F5] text-[#5C6266]'
                  }`}
                >
                  {s.activa ? 'Activa' : 'Inactiva'}
                </button>
                <button
                  type="button"
                  onClick={() => void deleteSeason(s.id)}
                  aria-label={`Eliminar ${s.nombre}`}
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DISCOUNTS & PROMOS */}
      <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <Tag size={19} className="text-[#C8A97E]" />
          <h2 className="text-base font-bold text-[#181A1B]">Descuentos y Códigos Promocionales</h2>
        </div>

        <form onSubmit={handleCreatePromo} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
          <label className="block lg:col-span-2">
            <span className="text-xs font-semibold text-[#5C6266]">Título</span>
            <input
              type="text"
              required
              value={promoTitle}
              onChange={(e) => setPromoTitle(e.target.value)}
              placeholder="Ej: 15% OFF estadías de +4 noches"
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Tipo</span>
            <select
              value={promoType}
              onChange={(e) => setPromoType(e.target.value as PromotionType)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
            >
              <option value="codigo">Por código</option>
              <option value="noches">Automático por noches</option>
              <option value="banner">Solo cartel portada</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">
              {promoType === 'noches' ? 'Mín. noches' : 'Código'}
            </span>
            {promoType === 'noches' ? (
              <input
                type="number"
                min={1}
                value={minNights}
                onChange={(e) => setMinNights(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm tabular-nums"
              />
            ) : (
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="VERANO10"
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm uppercase"
              />
            )}
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">% Descuento</span>
            <input
              type="number"
              min={0}
              max={90}
              value={promoPercent}
              onChange={(e) => setPromoPercent(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm tabular-nums"
            />
          </label>
          <button
            type="submit"
            disabled={savingPromo}
            className="rounded-xl bg-[#181A1B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C8A97E] hover:text-[#181A1B] cursor-pointer"
          >
            Publicar
          </button>
        </form>

        <div className="divide-y divide-[#EAE5DC] border-t border-[#EAE5DC]">
          {promotions.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <p className="font-semibold text-[#181A1B]">{p.titulo}</p>
                <p className="text-xs text-[#5C6266]">
                  {p.tipo === 'noches'
                    ? `Automático desde ${p.min_noches} noches`
                    : p.codigo_o_etiqueta
                    ? `Código: ${p.codigo_o_etiqueta}`
                    : 'Banner informativo'}{' '}
                  · {p.porcentaje_descuento}% OFF
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void togglePromo(p)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    p.activa ? 'bg-emerald-600 text-white' : 'border border-[#EAE5DC] bg-[#FAF8F5] text-[#5C6266]'
                  }`}
                >
                  {p.activa ? 'Activa' : 'Pausada'}
                </button>
                <button
                  type="button"
                  onClick={() => void deletePromo(p.id)}
                  aria-label={`Eliminar ${p.titulo}`}
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
