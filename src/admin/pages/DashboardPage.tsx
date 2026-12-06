import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  Camera,
  DollarSign,
  MessageCircle,
  Settings,
  Tag,
} from 'lucide-react';
import { useHotelData } from '../../context/HotelDataContext';

export function DashboardPage() {
  const { rooms, activePromotion, settings, loading } = useHotelData();

  const publishedCount = rooms.filter((r) => r.estado === 'disponible').length;
  const pausedOrUnavailableCount = rooms.filter((r) => r.estado !== 'disponible').length;

  const prices = rooms.map((r) => r.precio_noche_ars).filter((p) => p > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  const formatArs = (n: number) =>
    `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(n)}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-sans text-2xl font-bold text-[#0F2537]">Resumen Operativo</h1>
        <p className="mt-1 text-sm text-[#0F2537]/70">
          Estado en tiempo real de habitaciones, tarifas y contacto de Hotel DYD.
        </p>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl border border-[#E5E0D8] bg-white" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
                Habitaciones
              </span>
              <BedDouble size={18} className="text-[#C85A32]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-2xl font-bold tabular-nums text-[#0F2537]">
              {publishedCount} activas
            </p>
            <p className="mt-1 text-xs text-[#0F2537]/65">
              {pausedOrUnavailableCount} pausadas o sin disp.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
                Rango Tarifas (ARS)
              </span>
              <DollarSign size={18} className="text-[#C85A32]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-xl font-bold tabular-nums text-[#0F2537]">
              {minPrice > 0 ? `${formatArs(minPrice)} – ${formatArs(maxPrice)}` : 'Sin tarifas'}
            </p>
            <p className="mt-1 text-xs text-[#0F2537]/65">
              {settings.show_prices ? 'Precios visibles en la web' : 'Modo "Consultar tarifa"'}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
                Promoción en Portada
              </span>
              <Tag size={18} className="text-[#C85A32]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-base font-bold text-[#0F2537] truncate">
              {activePromotion ? activePromotion.titulo : 'Ninguna activa'}
            </p>
            <p className="mt-1 text-xs text-[#0F2537]/65">
              {activePromotion ? activePromotion.descuento_texto || 'Visible en Hero' : 'Podés activar una en 1 clic'}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
                WhatsApp Recepción
              </span>
              <MessageCircle size={18} className="text-[#C85A32]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-base font-bold tabular-nums text-[#0F2537]">
              {settings.whatsapp_number}
            </p>
            <p className="mt-1 text-xs text-[#0F2537]/65">
              Check-in {settings.checkin_time} · Out {settings.checkout_time}
            </p>
          </div>
        </div>
      )}

      {/* 1-Click Operational Shortcuts */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2537]/70">
          Accesos directos
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            to="/admin/tarifas"
            className="group flex items-center justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 hover:border-[#C85A32] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1ECE4] text-[#C85A32]">
                <DollarSign size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F2537]">Actualizar tarifas</p>
                <p className="text-xs text-[#0F2537]/65">Edición rápida y aumento masivo</p>
              </div>
            </div>
            <ArrowRight size={17} className="text-[#0F2537]/40 group-hover:text-[#C85A32] transition-colors" />
          </Link>

          <Link
            to="/admin/habitaciones"
            className="group flex items-center justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 hover:border-[#C85A32] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1ECE4] text-[#C85A32]">
                <Camera size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F2537]">Subir fotos</p>
                <p className="text-xs text-[#0F2537]/65">Galería, portadas y disponibilidad</p>
              </div>
            </div>
            <ArrowRight size={17} className="text-[#0F2537]/40 group-hover:text-[#C85A32] transition-colors" />
          </Link>

          <Link
            to="/admin/configuracion"
            className="group flex items-center justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 hover:border-[#C85A32] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1ECE4] text-[#C85A32]">
                <Settings size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F2537]">Editar WhatsApp / Contacto</p>
                <p className="text-xs text-[#0F2537]/65">Número, mensajes y horarios</p>
              </div>
            </div>
            <ArrowRight size={17} className="text-[#0F2537]/40 group-hover:text-[#C85A32] transition-colors" />
          </Link>
        </div>
      </div>
    </div>
  );
}
