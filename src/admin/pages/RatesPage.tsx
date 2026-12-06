import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Percent, Save } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';

type AdjustmentMode = 'percent' | 'fixed';
type RoundingStep = 1 | 500 | 1000;

function smartRound(value: number, step: RoundingStep): number {
  const safe = Math.max(0, value);
  if (step === 1) return Math.round(safe);
  return Math.round(safe / step) * step;
}

export function RatesPage() {
  const { rooms, settings, refresh } = useHotelData();
  const { showToast } = useToast();

  // Inline editable rates state
  const [draftRates, setDraftRates] = useState<
    Record<string, { ars: string; usd: string }>
  >({});
  const [savingRowId, setSavingRowId] = useState<string | null>(null);
  const [showPrices, setShowPrices] = useState<boolean>(settings.show_prices);

  // Bulk adjustment state
  const [mode, setMode] = useState<AdjustmentMode>('percent');
  const [amountInput, setAmountInput] = useState<string>('10');
  const [rounding, setRounding] = useState<RoundingStep>(500);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmBulkOpen, setConfirmBulkOpen] = useState(false);
  const [applyingBulk, setApplyingBulk] = useState(false);

  useEffect(() => {
    const initial: Record<string, { ars: string; usd: string }> = {};
    for (const r of rooms) {
      initial[r.id] = {
        ars: String(r.precio_noche_ars),
        usd: r.precio_noche_usd !== null ? String(r.precio_noche_usd) : '',
      };
    }
    setDraftRates(initial);
    setSelectedIds(rooms.map((r) => r.id));
  }, [rooms]);

  useEffect(() => {
    setShowPrices(settings.show_prices);
  }, [settings.show_prices]);

  const handleToggleShowPrices = async () => {
    if (!supabase) return;
    const next = !showPrices;
    setShowPrices(next);
    try {
      const { error } = await supabase
        .from('hotel_settings')
        .update({ show_prices: next })
        .eq('id', 1);
      if (error) throw error;
      showToast(
        next ? 'Precios visibles en el sitio público' : 'Modo "Consultar tarifa" activado'
      );
      await refresh();
    } catch {
      setShowPrices(!next);
      showToast('No se pudo cambiar la visibilidad de precios', 'error');
    }
  };

  const handleSaveRow = async (roomId: string) => {
    if (!supabase) return;
    const draft = draftRates[roomId];
    if (!draft) return;

    setSavingRowId(roomId);
    try {
      const { error } = await supabase
        .from('rooms')
        .update({
          precio_noche_ars: Number(draft.ars) || 0,
          precio_noche_usd: draft.usd.trim() ? Number(draft.usd) : null,
        })
        .eq('id', roomId);

      if (error) throw error;
      showToast('Tarifas actualizadas');
      await refresh();
    } catch {
      showToast('Error al guardar la tarifa', 'error');
    } finally {
      setSavingRowId(null);
    }
  };

  const toggleSelectRoom = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bulkPreview = useMemo(() => {
    const delta = Number(amountInput) || 0;
    return rooms
      .filter((r) => selectedIds.includes(r.id))
      .map((r) => {
        const current = r.precio_noche_ars;
        const rawNext =
          mode === 'percent' ? current * (1 + delta / 100) : current + delta;
        const nextPrice = smartRound(rawNext, rounding);
        return {
          id: r.id,
          nombre: r.nombre,
          current,
          nextPrice,
        };
      });
  }, [rooms, selectedIds, mode, amountInput, rounding]);

  const handleApplyBulk = async () => {
    if (!supabase || bulkPreview.length === 0) return;
    setApplyingBulk(true);
    try {
      await Promise.all(
        bulkPreview.map((item) =>
          supabase!
            .from('rooms')
            .update({ precio_noche_ars: item.nextPrice })
            .eq('id', item.id)
        )
      );
      showToast('Tarifas actualizadas masivamente');
      setConfirmBulkOpen(false);
      await refresh();
    } catch {
      showToast('Error al aplicar el aumento masivo', 'error');
    } finally {
      setApplyingBulk(false);
    }
  };

  const formatArs = (n: number) =>
    `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(n)}`;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-2xl font-bold text-[#0F2537]">
            Tarifas y Aumento Masivo
          </h1>
          <p className="mt-1 text-sm text-[#0F2537]/70">
            Editá precios por habitación al instante o aplicá ajustes porcentuales con redondeo.
          </p>
        </div>

        {/* Toggle public price visibility */}
        <button
          type="button"
          onClick={handleToggleShowPrices}
          className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
            showPrices
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-[#E5E0D8] bg-white text-[#0F2537]'
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              showPrices ? 'bg-emerald-600' : 'bg-slate-400'
            }`}
          />
          <span>
            {showPrices ? 'Mostrando precios en la web' : 'Solo "Consultar tarifa"'}
          </span>
        </button>
      </div>

      {/* Inline Quick Rate Editor */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-white overflow-hidden">
        <div className="border-b border-[#E5E0D8] bg-[#FAF8F5] px-5 py-3.5">
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-[#0F2537]/75">
            Edición rápida por habitación
          </h2>
        </div>

        <div className="divide-y divide-[#E5E0D8]">
          {rooms.map((room) => {
            const draft = draftRates[room.id] ?? {
              ars: String(room.precio_noche_ars),
              usd: room.precio_noche_usd !== null ? String(room.precio_noche_usd) : '',
            };

            return (
              <div
                key={room.id}
                className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#0F2537]">{room.nombre}</p>
                  <p className="text-xs text-[#0F2537]/60">
                    {room.capacidad_personas} huéspedes · {room.configuracion_camas}
                  </p>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                  <label className="flex-1 min-w-[130px] sm:flex-initial">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/65">
                      Tarifa ARS
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={draft.ars}
                      onChange={(e) =>
                        setDraftRates((prev) => ({
                          ...prev,
                          [room.id]: { ...draft, ars: e.target.value },
                        }))
                      }
                      className="mt-1 w-full sm:w-36 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3 py-2 text-sm font-bold tabular-nums text-[#0F2537]"
                    />
                  </label>

                  <label className="flex-1 min-w-[110px] sm:flex-initial">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/65">
                      USD (opcional)
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={draft.usd}
                      placeholder="—"
                      onChange={(e) =>
                        setDraftRates((prev) => ({
                          ...prev,
                          [room.id]: { ...draft, usd: e.target.value },
                        }))
                      }
                      className="mt-1 w-full sm:w-28 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3 py-2 text-sm font-bold tabular-nums text-[#0F2537]"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => void handleSaveRow(room.id)}
                    disabled={savingRowId === room.id}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2537] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C85A32] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <Save size={14} aria-hidden="true" />
                    <span>{savingRowId === room.id ? 'Guardando...' : 'Guardar'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bulk Rate Adjustment Tool */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1ECE4] text-[#C85A32]">
            <Percent size={18} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-sans text-lg font-bold text-[#0F2537]">
              Herramienta de Ajuste Masivo (ARS)
            </h2>
            <p className="text-xs text-[#0F2537]/65">
              Aplicá un aumento o descuento a todas o a las habitaciones seleccionadas con vista previa.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Tipo de ajuste
            </span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as AdjustmentMode)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#0F2537]"
            >
              <option value="percent">Porcentaje (%)</option>
              <option value="fixed">Monto fijo (ARS)</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              {mode === 'percent' ? 'Porcentaje (+10 o -10)' : 'Monto en ARS (+5000)'}
            </span>
            <input
              type="number"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-bold tabular-nums text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Redondeo inteligente
            </span>
            <select
              value={rounding}
              onChange={(e) => setRounding(Number(e.target.value) as RoundingStep)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#0F2537]"
            >
              <option value={500}>Múltiplos de $500</option>
              <option value={1000}>Múltiplos de $1.000</option>
              <option value={1}>Sin redondeo</option>
            </select>
          </label>
        </div>

        {/* Selection checkboxes */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
            Habitaciones incluidas
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {rooms.map((r) => {
              const checked = selectedIds.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => toggleSelectRoom(r.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#C85A32] bg-[#FAF8F5] text-[#0F2537]'
                      : 'border-[#E5E0D8] bg-white text-[#0F2537]/55'
                  }`}
                >
                  {checked && <Check size={13} className="text-[#C85A32]" />}
                  <span>{r.nombre}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparative Preview */}
        {bulkPreview.length > 0 && (
          <div className="rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F2537]/65">
              Vista previa comparativa
            </p>
            <ul className="mt-3 divide-y divide-[#E5E0D8]">
              {bulkPreview.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                >
                  <span className="font-medium text-[#0F2537]">{item.nombre}</span>
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <span className="text-[#0F2537]/60">{formatArs(item.current)}</span>
                    <ArrowRight size={14} className="text-[#C85A32]" aria-hidden="true" />
                    <span className="font-bold text-[#0F2537]">{formatArs(item.nextPrice)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Confirmation action */}
        <div className="flex items-center justify-end gap-3">
          {confirmBulkOpen ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#0F2537]/80">
                ¿Confirmás actualizar {bulkPreview.length} habitaciones?
              </span>
              <button
                type="button"
                onClick={handleApplyBulk}
                disabled={applyingBulk}
                className="rounded-xl bg-[#C85A32] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A94724] cursor-pointer"
              >
                {applyingBulk ? 'Aplicando...' : 'Sí, aplicar ajuste'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmBulkOpen(false)}
                className="rounded-xl border border-[#E5E0D8] px-3.5 py-2.5 text-xs font-semibold text-[#0F2537]"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={bulkPreview.length === 0}
              onClick={() => setConfirmBulkOpen(true)}
              className="rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A94724] disabled:opacity-50 cursor-pointer"
            >
              Aplicar ajuste masivo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
