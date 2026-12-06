import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BedDouble,
  DollarSign,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Tag,
  X,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';

const adminNavItems = [
  { to: '/admin', label: 'Resumen', icon: LayoutDashboard, end: true },
  { to: '/admin/habitaciones', label: 'Habitaciones', icon: BedDouble, end: false },
  { to: '/admin/tarifas', label: 'Tarifas', icon: DollarSign, end: false },
  { to: '/admin/promociones', label: 'Promociones', icon: Tag, end: false },
  { to: '/admin/configuracion', label: 'Configuración', icon: Settings, end: false },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      navigate('/admin/login', { replace: true });
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        navigate('/admin/login', { replace: true });
      } else {
        setUserEmail(data.session.user.email ?? '');
        setCheckingAuth(false);
      }
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/admin/login', { replace: true });
      } else {
        setUserEmail(session.user.email ?? '');
        setCheckingAuth(false);
      }
    });

    return () => {
      mounted = false;
      authSub.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    showToast('Sesión cerrada');
    navigate('/admin/login', { replace: true });
  };

  if (checkingAuth) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#FAF8F5] text-sm font-medium text-[#0F2537]">
        Verificando sesión...
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[#FAF8F5] text-[#0F2537]">
      {/* Desktop Sidebar (#0F2537) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between bg-[#0F2537] text-[#FAF8F5]">
        <div>
          <div className="border-b border-[#FAF8F5]/12 px-6 py-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32]">
              HOTEL DYD · ADMIN
            </p>
            <p className="mt-1 text-xs text-[#FAF8F5]/65 truncate">{userEmail}</p>
          </div>

          <nav className="p-4 space-y-1" aria-label="Menú de administración">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C85A32] text-white'
                        : 'text-[#FAF8F5]/80 hover:bg-[#FAF8F5]/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#FAF8F5]/12 p-4 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FAF8F5]/20 px-3.5 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#FAF8F5]/10 transition-colors"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Ver web en vivo</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#FAF8F5]/75 hover:bg-[#FAF8F5]/10 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Mobile + Desktop utility header) */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E5E0D8] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú del panel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] text-[#0F2537] lg:hidden"
            >
              <Menu size={19} />
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F2537] lg:hidden">
                HOTEL DYD · ADMIN
              </p>
              <p className="hidden lg:block text-xs font-medium text-[#0F2537]/65">
                Gestión hotelera · Villa Díaz Vélez, Necochea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#0F2537] hover:bg-[#F1ECE4] transition-colors"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Ver web en vivo</span>
              <span className="sm:hidden">Web</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2537] px-3 py-2 text-xs font-semibold text-white hover:bg-[#193A56] transition-colors cursor-pointer"
            >
              <LogOut size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </header>

        {/* Mobile Touch Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#0F2537]/50"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-72 flex-col justify-between bg-[#0F2537] p-5 text-[#FAF8F5]">
              <div>
                <div className="flex items-center justify-between border-b border-[#FAF8F5]/15 pb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.14em]">
                    HOTEL DYD · ADMIN
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Cerrar menú"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FAF8F5]/20"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="mt-5 space-y-1.5">
                  {adminNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                            isActive ? 'bg-[#C85A32] text-white' : 'text-[#FAF8F5]/85'
                          }`
                        }
                      >
                        <Icon size={18} aria-hidden="true" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#FAF8F5]/15 pt-4 text-xs text-[#FAF8F5]/65">
                <p className="truncate">{userEmail}</p>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 pb-24 sm:p-6 lg:p-8 lg:pb-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>

        {/* Mobile Bottom Touch Bar */}
        <nav
          aria-label="Navegación rápida móvil"
          className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#E5E0D8] bg-white lg:hidden"
        >
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold ${
                    isActive ? 'text-[#C85A32]' : 'text-[#0F2537]/65'
                  }`
                }
              >
                <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate max-w-[64px]">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
