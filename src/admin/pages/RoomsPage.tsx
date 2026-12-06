import { useState } from 'react';
import { Edit3, Plus, Users } from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';
import type { RoomRecord, RoomStatus } from '../../types/hotel';
import { RoomEditorModal } from '../components/RoomEditorModal';

const STATUS_BADGES: Record<RoomStatus, { label: string; className: string }> = {
  disponible: { label: 'Disponible', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  sin_disponibilidad: {
    label: 'Sin disponibilidad',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  pausada: { label: 'Pausada', className: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export function RoomsPage() {
  const { rooms, loading, refresh } = useHotelData();
  const { showToast } = useToast();
  const [editingRoom, setEditingRoom] = useState<RoomRecord | null | undefined>(undefined);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleQuickStatusChange = async (room: RoomRecord, newStatus: RoomStatus) => {
    if (!supabase) return;
    setUpdatingId(room.id);
    try {
      const { error } = await supabase
        .from('rooms')
        .update({ estado: newStatus })
        .eq('id', room.id);
      if (error) throw error;
      showToast('Estado de habitación modificado');
      await refresh();
    } catch {
      showToast('No se pudo actualizar el estado', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const formatArs = (n: number) =>
    `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(n)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-2xl font-bold text-[#0F2537]">Habitaciones</h1>
          <p className="mt-1 text-sm text-[#0F2537]/70">
            Editá descripciones, amenities, fotos de portada y disponibilidad inmediata.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditingRoom(null)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A94724] cursor-pointer"
        >
          <Plus size={17} aria-hidden="true" />
          <span>Nueva habitación</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl border border-[#E5E0D8] bg-white" />
          ))}
        </div>
      ) : (
        <>
          {/* Mobile Card List */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {rooms.map((room) => {
              const cover = room.imagenes[0] || '/images/hotel/hab-doble.webp';
              return (
                <article
                  key={room.id}
                  className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white"
                >
                  <div className="flex gap-3.5 p-4">
                    <img
                      src={cover}
                      alt={room.nombre}
                      className="h-20 w-24 shrink-0 rounded-xl object-cover bg-[#F1ECE4]"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-sans text-base font-bold text-[#0F2537] truncate">
                        {room.nombre}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#0F2537]/65">
                        <Users size={13} aria-hidden="true" />
                        <span>{room.capacidad_personas} huéspedes</span>
                      </p>
                      <p className="mt-2 text-sm font-bold tabular-nums text-[#0F2537]">
                        {formatArs(room.precio_noche_ars)} <span className="text-xs font-normal">/ noche</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#E5E0D8] bg-[#FAF8F5] px-4 py-3">
                    <select
                      aria-label={`Estado de ${room.nombre}`}
                      value={room.estado}
                      disabled={updatingId === room.id}
                      onChange={(e) =>
                        void handleQuickStatusChange(room, e.target.value as RoomStatus)
                      }
                      className="rounded-lg border border-[#E5E0D8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F2537]"
                    >
                      <option value="disponible">Disponible</option>
                      <option value="sin_disponibilidad">Sin disponibilidad</option>
                      <option value="pausada">Pausada</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => setEditingRoom(room)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2537] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Edit3 size={13} aria-hidden="true" />
                      <span>Editar</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Clean Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E0D8] bg-[#FAF8F5] text-xs font-semibold uppercase tracking-wider text-[#0F2537]/65">
                <tr>
                  <th className="px-5 py-3.5">Habitación</th>
                  <th className="px-4 py-3.5">Capacidad</th>
                  <th className="px-4 py-3.5">Tarifa ARS</th>
                  <th className="px-4 py-3.5">Estado</th>
                  <th className="px-5 py-3.5 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8]">
                {rooms.map((room) => {
                  const cover = room.imagenes[0] || '/images/hotel/hab-doble.webp';
                  const badge = STATUS_BADGES[room.estado];
                  return (
                    <tr key={room.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={cover}
                            alt={room.nombre}
                            className="h-12 w-16 shrink-0 rounded-lg object-cover bg-[#F1ECE4]"
                          />
                          <div>
                            <p className="font-semibold text-[#0F2537]">{room.nombre}</p>
                            <p className="text-xs text-[#0F2537]/60">{room.configuracion_camas}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-xs font-medium text-[#0F2537]/80">
                        {room.capacidad_personas} personas
                      </td>
                      <td className="px-4 py-4 font-bold tabular-nums text-[#0F2537]">
                        {formatArs(room.precio_noche_ars)}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          aria-label={`Estado de ${room.nombre}`}
                          value={room.estado}
                          disabled={updatingId === room.id}
                          onChange={(e) =>
                            void handleQuickStatusChange(room, e.target.value as RoomStatus)
                          }
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${badge.className}`}
                        >
                          <option value="disponible">Disponible</option>
                          <option value="sin_disponibilidad">Sin disponibilidad</option>
                          <option value="pausada">Pausada</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setEditingRoom(room)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F2537] hover:border-[#C85A32] hover:text-[#C85A32] transition-colors cursor-pointer"
                        >
                          <Edit3 size={13} aria-hidden="true" />
                          <span>Editar</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {editingRoom !== undefined && (
        <RoomEditorModal
          room={editingRoom}
          nextOrder={rooms.length + 1}
          onClose={() => setEditingRoom(undefined)}
          onSaved={refresh}
        />
      )}
    </div>
  );
}
