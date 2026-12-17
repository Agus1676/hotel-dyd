import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';
import type { CmsContent } from '../../types/hotel';

export function CmsPage() {
  const { cms, refresh } = useHotelData();
  const { showToast } = useToast();
  const [draft, setDraft] = useState<CmsContent>(cms);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(cms);
  }, [cms]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from('hotel_settings')
        .update({
          hero_highlight: draft.hero_headline,
          cms_content: draft,
        })
        .eq('id', 1);

      if (error) throw error;
      showToast('Todos los textos de la web fueron actualizados');
      await refresh();
    } catch {
      showToast('No se pudieron guardar los textos', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-medium text-[#181A1B]">
          Gestor Total de Textos (CMS)
        </h1>
        <p className="mt-1 text-sm text-[#5C6266]">
          Editá absolutamente todos los títulos, subtítulos, servicios, extras, referencias de ubicación, políticas y Footer.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Hero */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            1. Hero Principal
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow superior</span>
              <input
                type="text"
                value={draft.hero_eyebrow}
                onChange={(e) => setDraft({ ...draft, hero_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Píldora / Badge</span>
              <input
                type="text"
                value={draft.hero_badge}
                onChange={(e) => setDraft({ ...draft, hero_badge: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Titular H1</span>
            <input
              type="text"
              value={draft.hero_headline}
              onChange={(e) => setDraft({ ...draft, hero_headline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Bajada breve</span>
            <textarea
              rows={2}
              value={draft.hero_subheadline}
              onChange={(e) => setDraft({ ...draft, hero_subheadline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>
        </section>

        {/* 2. Pestañas del Hero */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            2. Pestañas interactivas del Hero (01, 02, 03)
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {draft.hero_tabs.map((tab, idx) => (
              <div key={tab.id} className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] p-4 space-y-2.5">
                <p className="text-xs font-bold text-[#C8A97E]">Pestaña {tab.code}</p>
                <input
                  type="text"
                  value={tab.label}
                  onChange={(e) => {
                    const next = [...draft.hero_tabs];
                    next[idx] = { ...tab, label: e.target.value };
                    setDraft({ ...draft, hero_tabs: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-2 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={tab.title}
                  onChange={(e) => {
                    const next = [...draft.hero_tabs];
                    next[idx] = { ...tab, title: e.target.value };
                    setDraft({ ...draft, hero_tabs: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  value={tab.description}
                  onChange={(e) => {
                    const next = [...draft.hero_tabs];
                    next[idx] = { ...tab, description: e.target.value };
                    setDraft({ ...draft, hero_tabs: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-2 text-xs"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 3. Espacios + Habitaciones + Galería encabezados */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            3. Nuestros Espacios, Habitaciones y Galería
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow Espacios</span>
              <input
                type="text"
                value={draft.bento_eyebrow}
                onChange={(e) => setDraft({ ...draft, bento_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Espacios</span>
              <input
                type="text"
                value={draft.bento_title}
                onChange={(e) => setDraft({ ...draft, bento_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {draft.bento_cards.map((card, idx) => (
              <div key={card.id} className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] p-4 space-y-2">
                <input
                  type="text"
                  value={card.eyebrow}
                  onChange={(e) => {
                    const next = [...draft.bento_cards];
                    next[idx] = { ...card, eyebrow: e.target.value };
                    setDraft({ ...draft, bento_cards: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-1.5 text-[11px] font-semibold"
                />
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => {
                    const next = [...draft.bento_cards];
                    next[idx] = { ...card, title: e.target.value };
                    setDraft({ ...draft, bento_cards: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-1.5 text-xs font-semibold"
                />
                <textarea
                  rows={2}
                  value={card.description}
                  onChange={(e) => {
                    const next = [...draft.bento_cards];
                    next[idx] = { ...card, description: e.target.value };
                    setDraft({ ...draft, bento_cards: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-[#EAE5DC] pt-4">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow Habitaciones</span>
              <input
                type="text"
                value={draft.rooms_eyebrow}
                onChange={(e) => setDraft({ ...draft, rooms_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Habitaciones</span>
              <input
                type="text"
                value={draft.rooms_title}
                onChange={(e) => setDraft({ ...draft, rooms_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Subtítulo Habitaciones</span>
              <input
                type="text"
                value={draft.rooms_subtitle}
                onChange={(e) => setDraft({ ...draft, rooms_subtitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#EAE5DC] pt-4">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow Galería</span>
              <input
                type="text"
                value={draft.gallery_eyebrow}
                onChange={(e) => setDraft({ ...draft, gallery_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Galería</span>
              <input
                type="text"
                value={draft.gallery_title}
                onChange={(e) => setDraft({ ...draft, gallery_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
              />
            </label>
          </div>
        </section>

        {/* 4. Servicios + Extras del Cotizador */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            4. Servicios y Extras del Cotizador
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow Servicios</span>
              <input
                type="text"
                value={draft.services_eyebrow}
                onChange={(e) => setDraft({ ...draft, services_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Servicios</span>
              <input
                type="text"
                value={draft.services_title}
                onChange={(e) => setDraft({ ...draft, services_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-sm font-semibold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {draft.services_list.map((srv, idx) => (
              <div key={srv.id} className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] p-3.5 space-y-2">
                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) => {
                    const next = [...draft.services_list];
                    next[idx] = { ...srv, title: e.target.value };
                    setDraft({ ...draft, services_list: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-2.5 py-1.5 text-xs font-semibold"
                />
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => {
                    const next = [...draft.services_list];
                    next[idx] = { ...srv, description: e.target.value };
                    setDraft({ ...draft, services_list: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="border-t border-[#EAE5DC] pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5C6266]">
                Extras opcionales del cotizador
              </span>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    extras: [
                      ...draft.extras,
                      { id: `extra-${Date.now()}`, label: 'Nuevo extra', price_ars: 10000 },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-full border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#181A1B]"
              >
                <Plus size={12} /> Agregar extra
              </button>
            </div>
            <div className="space-y-2">
              {draft.extras.map((ext, idx) => (
                <div key={ext.id} className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={ext.label}
                    onChange={(e) => {
                      const next = [...draft.extras];
                      next[idx] = { ...ext, label: e.target.value };
                      setDraft({ ...draft, extras: next });
                    }}
                    className="flex-1 min-w-[200px] rounded-lg border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    value={ext.price_ars}
                    onChange={(e) => {
                      const next = [...draft.extras];
                      next[idx] = { ...ext, price_ars: Number(e.target.value) || 0 };
                      setDraft({ ...draft, extras: next });
                    }}
                    className="w-28 rounded-lg border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-1.5 text-xs font-bold tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        extras: draft.extras.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Ubicación, Políticas y Footer */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            5. Ubicación, Políticas y Footer
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Eyebrow Ubicación</span>
              <input
                type="text"
                value={draft.location_eyebrow}
                onChange={(e) => setDraft({ ...draft, location_eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Subtítulo Ubicación</span>
              <input
                type="text"
                value={draft.location_subtitle}
                onChange={(e) => setDraft({ ...draft, location_subtitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {draft.walking_references.map((ref, idx) => (
              <div key={`${ref.place}-${idx}`} className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] p-3.5 space-y-2">
                <input
                  type="text"
                  value={ref.place}
                  onChange={(e) => {
                    const next = [...draft.walking_references];
                    next[idx] = { ...ref, place: e.target.value };
                    setDraft({ ...draft, walking_references: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-2.5 py-1.5 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={ref.time}
                  onChange={(e) => {
                    const next = [...draft.walking_references];
                    next[idx] = { ...ref, time: e.target.value };
                    setDraft({ ...draft, walking_references: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={ref.detail}
                  onChange={(e) => {
                    const next = [...draft.walking_references];
                    next[idx] = { ...ref, detail: e.target.value };
                    setDraft({ ...draft, walking_references: next });
                  }}
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Políticas de reserva</span>
            <textarea
              rows={2}
              value={draft.booking_policies}
              onChange={(e) => setDraft({ ...draft, booking_policies: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#5C6266]">Texto del Footer</span>
            <input
              type="text"
              value={draft.footer_tagline}
              onChange={(e) => setDraft({ ...draft, footer_tagline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
            />
          </label>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#181A1B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C8A97E] hover:text-[#181A1B] transition-colors disabled:opacity-60"
          >
            <Save size={15} />
            <span>{saving ? 'Guardando...' : 'Guardar todos los textos'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
