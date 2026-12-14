import { useState, type DragEvent, type FormEvent } from 'react';
import { ImagePlus, Star, Trash2, Upload, X } from 'lucide-react';
import { STORAGE_BUCKET, supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';
import { AVAILABLE_AMENITIES, type RoomRecord, type RoomStatus } from '../../types/hotel';
import { compressImageToWebP } from '../../utils/imageCompression';

interface RoomEditorModalProps {
  room: RoomRecord | null; // null = creating new room
  nextOrder: number;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function RoomEditorModal({ room, nextOrder, onClose, onSaved }: RoomEditorModalProps) {
  const { showToast } = useToast();
  const isNew = !room;

  const [nombre, setNombre] = useState(room?.nombre ?? '');
  const [slug, setSlug] = useState(room?.slug ?? '');
  const [descripcion, setDescripcion] = useState(room?.descripcion ?? '');
  const [capacidad, setCapacidad] = useState<number>(room?.capacidad_personas ?? 2);
  const [metros, setMetros] = useState<number>(room?.metros_cuadrados ?? 24);
  const [camas, setCamas] = useState(room?.configuracion_camas ?? 'Matrimonial o Twin');
  const [precioArs, setPrecioArs] = useState<string>(String(room?.precio_noche_ars ?? 75000));
  const [precioUsd, setPrecioUsd] = useState<string>(
    room?.precio_noche_usd != null ? String(room.precio_noche_usd) : ''
  );
  const [estado, setEstado] = useState<RoomStatus>(room?.estado ?? 'disponible');
  const [amenities, setAmenities] = useState<string[]>(
    room?.amenities ?? ['Desayuno incluido', 'Wi-Fi', 'TV', 'Ropa blanca', 'Baño privado']
  );
  const [imagenes, setImagenes] = useState<string[]>(room?.imagenes ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [draggingOver, setDraggingOver] = useState(false);

  const handleNameChange = (value: string) => {
    setNombre(value);
    if (isNew) {
      setSlug(toSlug(value));
    }
  };

  const toggleAmenity = (label: string) => {
    setAmenities((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const uploadFiles = async (files: FileList | File[]) => {
    if (!supabase) {
      showToast('Supabase no está configurado', 'error');
      return;
    }

    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileArray.length === 0) return;

    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const rawFile of fileArray) {
        const compressed = await compressImageToWebP(rawFile);
        const folder = slug || toSlug(nombre) || 'habitacion';
        const filePath = `rooms/${folder}/${Date.now()}-${compressed.name}`;

        const { error: uploadError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .upload(filePath, compressed, { upsert: true, contentType: 'image/webp' });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from(STORAGE_BUCKET)
          .getPublicUrl(filePath);

        if (publicUrlData?.publicUrl) {
          uploadedUrls.push(publicUrlData.publicUrl);
        }
      }

      setImagenes((prev) => [...prev, ...uploadedUrls]);
      showToast(
        uploadedUrls.length === 1
          ? 'Foto subida correctamente'
          : `${uploadedUrls.length} fotos subidas correctamente`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al subir imágenes';
      showToast(msg, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDraggingOver(false);
    if (e.dataTransfer.files?.length) {
      void uploadFiles(e.dataTransfer.files);
    }
  };

  const setAsCover = (index: number) => {
    setImagenes((prev) => {
      const copy = [...prev];
      const [selected] = copy.splice(index, 1);
      return [selected, ...copy];
    });
    showToast('Imagen marcada como portada');
  };

  const removeImage = (index: number) => {
    setImagenes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload = {
        nombre: nombre.trim(),
        slug: (slug || toSlug(nombre)).trim(),
        descripcion: descripcion.trim(),
        capacidad_personas: Number(capacidad) || 2,
        metros_cuadrados: Number(metros) || 24,
        configuracion_camas: camas.trim(),
        precio_noche_ars: Number(precioArs) || 0,
        precio_noche_usd: precioUsd.trim() ? Number(precioUsd) : null,
        amenities,
        imagenes,
        estado,
        orden: room?.orden ?? nextOrder,
      };

      if (isNew) {
        const { error } = await supabase.from('rooms').insert(payload);
        if (error) throw error;
        showToast('Habitación creada correctamente');
      } else {
        const { error } = await supabase.from('rooms').update(payload).eq('id', room.id);
        if (error) throw error;
        showToast('Habitación actualizada');
      }

      await onSaved();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo guardar la habitación';
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!supabase || !room) return;
    setSaving(true);
    try {
      const { error } = await supabase.from('rooms').delete().eq('id', room.id);
      if (error) throw error;
      showToast('Habitación eliminada');
      await onSaved();
      onClose();
    } catch {
      showToast('No se pudo eliminar la habitación', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2537]/55 p-3 sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isNew ? 'Nueva habitación' : `Editar ${room.nombre}`}
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E0D8] bg-[#FAF8F5] px-5 py-4">
          <h2 className="font-sans text-lg font-bold text-[#0F2537]">
            {isNew ? 'Nueva habitación' : `Editar: ${room.nombre}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E0D8] bg-white text-[#0F2537] hover:bg-[#F1ECE4]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Nombre de la categoría
              </span>
              <input
                type="text"
                required
                value={nombre}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Ej: Habitación Doble"
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Configuración de camas
              </span>
              <input
                type="text"
                required
                value={camas}
                onChange={(e) => setCamas(e.target.value)}
                placeholder="Ej: 1 Matrimonial + 1 Individual"
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Capacidad (personas)
              </span>
              <input
                type="number"
                min={1}
                max={12}
                required
                value={capacidad}
                onChange={(e) => setCapacidad(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums text-[#0F2537]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Superficie (m²)
              </span>
              <input
                type="number"
                min={8}
                max={300}
                required
                value={metros}
                onChange={(e) => setMetros(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums text-[#0F2537]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Estado de publicación
              </span>
              <select
                value={estado}
                onChange={(e) => setEstado(e.target.value as RoomStatus)}
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
              >
                <option value="disponible">Disponible</option>
                <option value="sin_disponibilidad">Sin disponibilidad</option>
                <option value="pausada">Pausada (oculta en web)</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Precio por noche (ARS)
              </span>
              <input
                type="number"
                min={0}
                step={100}
                required
                value={precioArs}
                onChange={(e) => setPrecioArs(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums text-[#0F2537]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Precio opcional (USD)
              </span>
              <input
                type="number"
                min={0}
                step={1}
                value={precioUsd}
                onChange={(e) => setPrecioUsd(e.target.value)}
                placeholder="Opcional"
                className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm tabular-nums text-[#0F2537]"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Descripción comercial
            </span>
            <textarea
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#0F2537]"
            />
          </label>

          {/* Visual Amenities Checkboxes */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
              Amenities incluidos
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {AVAILABLE_AMENITIES.map((item) => {
                const checked = amenities.includes(item);
                return (
                  <label
                    key={item}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                      checked
                        ? 'border-[#C85A32] bg-[#FAF8F5] text-[#0F2537]'
                        : 'border-[#E5E0D8] bg-white text-[#0F2537]/70'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAmenity(item)}
                      className="accent-[#C85A32]"
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Photo Gallery Manager */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                Galería de fotos ({imagenes.length})
              </p>
              <span className="text-[11px] text-[#0F2537]/60">
                Se comprimen automáticamente a WebP antes de subir
              </span>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingOver(true);
              }}
              onDragLeave={() => setDraggingOver(false)}
              onDrop={handleDrop}
              className={`mt-2.5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                draggingOver
                  ? 'border-[#C85A32] bg-[#FAF8F5]'
                  : 'border-[#E5E0D8] bg-[#FAF8F5]/60 hover:border-[#0F2537]/40'
              }`}
            >
              {uploading ? (
                <Upload size={22} className="animate-bounce text-[#C85A32]" />
              ) : (
                <ImagePlus size={22} className="text-[#C85A32]" />
              )}
              <span className="text-xs font-semibold text-[#0F2537]">
                {uploading
                  ? 'Comprimiendo y subiendo a Supabase Storage...'
                  : 'Arrastrá fotos acá o tocá para elegir desde tu celular'}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploading}
                onChange={(e) => {
                  if (e.target.files?.length) {
                    void uploadFiles(e.target.files);
                    e.target.value = '';
                  }
                }}
                className="sr-only"
              />
            </label>

            {imagenes.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {imagenes.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="group relative overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#F1ECE4]"
                  >
                    <img
                      src={url}
                      alt={`Foto ${idx + 1} de ${nombre}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute top-2 left-2 rounded-md bg-[#0F2537]/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        Portada
                      </span>
                    )}
                    <div className="flex items-center justify-between gap-1 bg-white p-2 border-t border-[#E5E0D8]">
                      {idx !== 0 ? (
                        <button
                          type="button"
                          onClick={() => setAsCover(idx)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F2537] hover:text-[#C85A32]"
                        >
                          <Star size={12} />
                          <span>Marcar como portada</span>
                        </button>
                      ) : (
                        <span className="text-[11px] font-medium text-[#0F2537]/55">
                          Imagen principal
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        aria-label="Eliminar foto"
                        className="rounded-lg p-1 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#E5E0D8] pt-5 sm:flex-row sm:items-center sm:justify-between">
            {!isNew ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={saving}
                    className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Confirmar eliminación
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-xl border border-[#E5E0D8] px-3 py-2 text-xs font-medium text-[#0F2537]"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700"
                >
                  <Trash2 size={14} />
                  <span>Eliminar habitación</span>
                </button>
              )
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2537] hover:bg-[#FAF8F5]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving || uploading}
                className="rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A94724] disabled:opacity-60 cursor-pointer"
              >
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
