import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BedDouble,
  CalendarRange,
  DollarSign,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';

const adminNavItems = [
  { to: '/admin', label: 'Resumen', icon: LayoutDashboard, end: true },
  { to: '/admin/habitaciones', label: 'Habitaciones', icon: BedDouble, end: false },
  { to: '/admin/tarifas', label: 'Tarifas', icon: DollarSign, end: false },
  { to: '/admin/temporadas', label: 'Temporadas y Promos', icon: CalendarRange, end: false },
  { to: '/admin/cms', label: 'Textos Web (CMS)', icon: FileText, end: false },
  { to: '/admin/media', label: 'Multimedia', icon: ImageIcon, end: false },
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
      navigate('/login', { replace: true });
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        navigate('/login', { replace: true });
      } else {
        setUserEmail(data.session.user.email ?? '');
        setCheckingAuth(false);
      }
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/login', { replace: true });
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
    if (supabase) await supabase.auth.signOut();
    showToast('Sesión cerrada');
    navigate('/login', { replace: true });
  };

  if (checkingAuth) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#FAF8F5] text-sm font-medium text-[#181A1B]">
        Verificando sesión...
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[#FAF8F5] text-[#181A1B]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between bg-[#181A1B] text-[#FAF8F5]">
        <div>
          <div className="border-b border-white/10 px-6 py-5">
            <p className="font-serif text-xl font-semibold text-white">
              DYD <span className="text-[#C8A97E]">Admin</span>
            </p>
            <p className="mt-1 text-xs text-white/60 truncate">{userEmail}</p>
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
                        ? 'bg-[#C8A97E] text-[#181A1B] font-semibold'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <ExternalLink size={13} aria-hidden="true" />
            <span>Ver web en vivo</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut size={13} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAE5DC] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE5DC] bg-[#FAF8F5] text-[#181A1B] lg:hidden"
            >
              <Menu size={18} />
            </button>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C6266]">
              DYD Hotel · Panel de Gestión
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#181A1B] hover:border-[#C8A97E]"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Ver web en vivo</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#181A1B] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <LogOut size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#181A1B]/50"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-72 flex-col justify-between bg-[#181A1B] p-5 text-[#FAF8F5]">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-serif text-lg font-semibold text-white">
                    DYD <span className="text-[#C8A97E]">Admin</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Cerrar menú"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20"
                  >
                    <X size={16} />
                  </button>
                </div>

                <nav className="mt-5 space-y-1">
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
                            isActive ? 'bg-[#C8A97E] text-[#181A1B] font-semibold' : 'text-white/80'
                          }`
                        }
                      >
                        <Icon size={17} aria-hidden="true" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

              <p className="border-t border-white/10 pt-4 text-xs text-white/60 truncate">
                {userEmail}
              </p>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 pb-12 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
