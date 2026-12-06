import { useState, type FormEvent } from 'react';
import { Plus, Tag, Trash2 } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';
import type { PromotionRecord } from '../../types/hotel';

export function PromotionsPage() {
  const { promotions, refresh } = useHotelData();
  const { showToast } = useToast();

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [etiqueta, setEtiqueta] = useState('');
  const [descuento, setDescuento] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !titulo.trim()) return;
    setCreating(true);
    try {
      const { error } = await supabase.from('promotions').insert({
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        codigo_o_etiqueta: etiqueta.trim(),
        descuento_texto: descuento.trim(),
        activa: true,
      });
      if (error) throw error;
      setTitulo('');
      setDescripcion('');
      setEtiqueta('');
      setDescuento('');
      showToast('Promoción creada y activada');
      await refresh();
    } catch {
      showToast('No se pudo crear la promoción', 'error');
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (promo: PromotionRecord) => {
    if (!supabase) return;
    try {
      const next = !promo.activa;
      const { error } = await supabase
        .from('promotions')
        .update({ activa: next })
        .eq('id', promo.id);
      if (error) throw error;
      showToast(next ? 'Promoción activada en portada' : 'Promoción pausada');
      await refresh();
    } catch {
      showToast('No se pudo cambiar el estado de la promoción', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!supabase) return;
    try {
      const { error } = await supabase.from('promotions').delete().eq('id', id);
      if (error) throw error;
      showToast('Promoción eliminada');
      await refresh();
    } catch {
      showToast('Error al eliminar la promoción', 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-sans text-2xl font-bold text-[#0F2537]">
          Promociones y Cartel Destacado
        </h1>
        <p className="mt-1 text-sm text-[#0F2537]/70">
          Activá o apagá promociones visibles en la portada pública en un segundo.
        </p>
      </div>

      {/* Create New Promotion */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:p-6 space-y-4"
      >
        <h2 className="font-sans text-base font-bold text-[#0F2537]">
          Nueva promoción destacada
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Título
            </span>
            <input
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: 10% OFF abonando por transferencia"
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Etiqueta o descuento corto
            </span>
            <input
              type="text"
              value={descuento}
              onChange={(e) => setDescuento(e.target.value)}
              placeholder="Ej: 10% OFF o 3x2 NOCHES"
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
            Descripción breve
          </span>
          <input
            type="text"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Ej: Válido reservando directo por WhatsApp para estadías de 3 noches o más."
            className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A94724] disabled:opacity-60 cursor-pointer"
          >
            <Plus size={16} aria-hidden="true" />
            <span>{creating ? 'Publicando...' : 'Publicar promoción'}</span>
          </button>
        </div>
      </form>

      {/* Promotions List */}
      <div className="space-y-3">
        {promotions.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 text-center text-sm text-[#0F2537]/65">
            No hay promociones cargadas todavía.
          </div>
        ) : (
          promotions.map((promo) => (
            <article
              key={promo.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    promo.activa ? 'bg-[#C85A32] text-white' : 'bg-[#F1ECE4] text-[#0F2537]/60'
                  }`}
                >
                  <Tag size={18} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-sans text-base font-bold text-[#0F2537]">{promo.titulo}</h3>
                    {promo.descuento_texto && (
                      <span className="rounded-md bg-[#F1ECE4] px-2 py-0.5 text-[11px] font-bold uppercase text-[#C85A32]">
                        {promo.descuento_texto}
                      </span>
                    )}
                  </div>
                  {promo.descripcion && (
                    <p className="mt-1 text-xs sm:text-sm text-[#0F2537]/70">{promo.descripcion}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => void toggleActive(promo)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    promo.activa
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-[#E5E0D8] bg-[#FAF8F5] text-[#0F2537] hover:bg-[#F1ECE4]'
                  }`}
                >
                  {promo.activa ? 'Activa en portada' : 'Activar'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(promo.id)}
                  aria-label={`Eliminar ${promo.titulo}`}
                  className="rounded-xl p-2 text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
