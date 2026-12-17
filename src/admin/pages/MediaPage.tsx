import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Save, Trash2, Upload } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { STORAGE_BUCKET, supabase } from '../../lib/supabase';
import type { CmsContent } from '../../types/hotel';
import { compressImageToWebP } from '../../utils/imageCompression';

export function MediaPage() {
  const { cms, refresh } = useHotelData();
  const { showToast } = useToast();
  const [draft, setDraft] = useState<CmsContent>(cms);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(cms);
  }, [cms]);

  const uploadSingleToStorage = async (file: File, folder: string): Promise<string> => {
    if (!supabase) throw new Error('Supabase no configurado');
    const webp = await compressImageToWebP(file);
    const path = `${folder}/${Date.now()}-${webp.name}`;
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(path, webp, { upsert: true, contentType: 'image/webp' });
    if (error) throw error;
    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    return data.publicUrl;
  };

  const handleReplaceHeroPhoto = async (file: File) => {
    setUploadingKey('hero');
    try {
      const url = await uploadSingleToStorage(file, 'hero');
      setDraft((prev) => ({ ...prev, hero_image: url }));
      showToast('Foto principal lista (guardá los cambios)');
    } catch {
      showToast('No se pudo subir la imagen', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleReplaceTabPhoto = async (index: number, file: File) => {
    setUploadingKey(`tab-${index}`);
    try {
      const url = await uploadSingleToStorage(file, 'hero-tabs');
      setDraft((prev) => {
        const tabs = [...prev.hero_tabs];
        tabs[index] = { ...tabs[index], image: url };
        return { ...prev, hero_tabs: tabs };
      });
      showToast('Imagen de pestaña subida');
    } catch {
      showToast('Error al subir imagen', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleReplaceBentoPhoto = async (index: number, file: File) => {
    setUploadingKey(`bento-${index}`);
    try {
      const url = await uploadSingleToStorage(file, 'bento');
      setDraft((prev) => {
        const cards = [...prev.bento_cards];
        cards[index] = { ...cards[index], image: url };
        return { ...prev, bento_cards: cards };
      });
      showToast('Imagen de espacio actualizada');
    } catch {
      showToast('Error al subir imagen', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleAddGalleryFiles = async (files: FileList) => {
    setUploadingKey('gallery');
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) continue;
        urls.push(await uploadSingleToStorage(file, 'gallery'));
      }
      setDraft((prev) => ({
        ...prev,
        gallery_images: [...prev.gallery_images, ...urls],
      }));
      showToast(`${urls.length} foto(s) agregadas a la galería`);
    } catch {
      showToast('Error al subir fotos a la galería', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  const moveGalleryItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.gallery_images.length) return;
    const next = [...draft.gallery_images];
    [next[index], next[target]] = [next[target], next[index]];
    setDraft({ ...draft, gallery_images: next });
  };

  const removeGalleryItem = (index: number) => {
    setDraft({
      ...draft,
      gallery_images: draft.gallery_images.filter((_, i) => i !== index),
    });
  };

  const handleSave = async () => {
    if (!supabase) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from('hotel_settings')
        .update({ cms_content: draft })
        .eq('id', 1);
      if (error) throw error;
      showToast('Galería y multimedia guardadas');
      await refresh();
    } catch {
      showToast('No se pudieron guardar los cambios', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-medium text-[#181A1B]">
            Gestor Multimedia
          </h1>
          <p className="mt-1 text-sm text-[#5C6266]">
            Subí o reemplazá fotos con conversión automática a WebP para Hero, Espacios y Galería.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleSave()}
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#181A1B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C8A97E] hover:text-[#181A1B] transition-colors"
        >
          <Save size={15} />
          <span>{saving ? 'Guardando...' : 'Guardar multimedia'}</span>
        </button>
      </div>

      {/* Hero Main & 3 Tabs */}
      <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
          Foto principal y 3 pestañas del Hero
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="overflow-hidden rounded-xl border border-[#EAE5DC] bg-[#FAF8F5]">
            <img src={draft.hero_image} alt="Hero principal" className="aspect-[4/3] w-full object-cover" />
            <div className="p-3 flex items-center justify-between">
              <span className="text-xs font-semibold">Hero Principal</span>
              <label className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-[#181A1B] px-3 py-1 text-[11px] font-semibold text-white">
                <Upload size={11} />
                <span>{uploadingKey === 'hero' ? '...' : 'Cambiar'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => e.target.files?.[0] && void handleReplaceHeroPhoto(e.target.files[0])}
                />
              </label>
            </div>
          </div>

          {draft.hero_tabs.map((tab, idx) => (
            <div key={tab.id} className="overflow-hidden rounded-xl border border-[#EAE5DC] bg-[#FAF8F5]">
              <img src={tab.image} alt={tab.label} className="aspect-[4/3] w-full object-cover" />
              <div className="p-3 flex items-center justify-between">
                <span className="text-xs font-semibold">
                  {tab.code} {tab.label}
                </span>
                <label className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-[#181A1B] px-3 py-1 text-[11px] font-semibold text-white">
                  <Upload size={11} />
                  <span>{uploadingKey === `tab-${idx}` ? '...' : 'Cambiar'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => e.target.files?.[0] && void handleReplaceTabPhoto(idx, e.target.files[0])}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Spaces Photos */}
      <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
          Fotos de &quot;Nuestros Espacios&quot;
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {draft.bento_cards.map((card, idx) => (
            <div key={card.id} className="overflow-hidden rounded-xl border border-[#EAE5DC] bg-[#FAF8F5]">
              <img src={card.image} alt={card.title} className="aspect-[16/10] w-full object-cover" />
              <div className="p-3 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold truncate">{card.eyebrow}</span>
                <label className="cursor-pointer shrink-0 inline-flex items-center gap-1 rounded-full bg-[#181A1B] px-3 py-1 text-[11px] font-semibold text-white">
                  <Upload size={11} />
                  <span>{uploadingKey === `bento-${idx}` ? '...' : 'Cambiar'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => e.target.files?.[0] && void handleReplaceBentoPhoto(idx, e.target.files[0])}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* General Hotel Gallery */}
      <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#181A1B]">
            Galería General del Hotel ({draft.gallery_images.length})
          </h2>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EAE5DC] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#181A1B] hover:border-[#C8A97E]">
            <ImagePlus size={15} className="text-[#C8A97E]" />
            <span>{uploadingKey === 'gallery' ? 'Subiendo...' : 'Subir fotos'}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void handleAddGalleryFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {draft.gallery_images.map((url, idx) => (
            <div key={`${url}-${idx}`} className="overflow-hidden rounded-xl border border-[#EAE5DC] bg-[#FAF8F5]">
              <img src={url} alt={`Galería ${idx + 1}`} className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between p-2 bg-white border-t border-[#EAE5DC]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveGalleryItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Mover antes"
                    className="rounded p-1 hover:bg-[#FAF8F5] disabled:opacity-30"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveGalleryItem(idx, 1)}
                    disabled={idx === draft.gallery_images.length - 1}
                    aria-label="Mover después"
                    className="rounded p-1 hover:bg-[#FAF8F5] disabled:opacity-30"
                  >
                    <ArrowDown size={13} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeGalleryItem(idx)}
                  aria-label="Eliminar de galería"
                  className="rounded p-1 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
