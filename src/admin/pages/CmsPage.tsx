import { useEffect, useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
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
      showToast('Textos de la web actualizados');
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
          Gestor de Textos (CMS)
        </h1>
        <p className="mt-1 text-sm text-[#5C6266]">
          Editá los titulares, pestañas del Hero, tarjetas del Bento Grid, políticas y Footer sin tocar código.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Hero Texts */}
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

        {/* 3 Hero Tabs */}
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
                  placeholder="Etiqueta corta"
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
                  placeholder="Título"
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
                  placeholder="Descripción"
                  className="w-full rounded-lg border border-[#EAE5DC] bg-white px-3 py-2 text-xs"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Bento Grid & Policies */}
        <section className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            3. Bento Grid, Servicios, Políticas y Footer
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Bento Grid</span>
              <input
                type="text"
                value={draft.bento_title}
                onChange={(e) => setDraft({ ...draft, bento_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5C6266]">Título Servicios</span>
              <input
                type="text"
                value={draft.services_title}
                onChange={(e) => setDraft({ ...draft, services_title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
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
            <span>{saving ? 'Guardando...' : 'Guardar textos'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
