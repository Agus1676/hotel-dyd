import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Lock, Mail } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate('/admin', { replace: true });
      }
    });
  }, [navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!supabase || !isSupabaseConfigured) {
      setErrorMessage(
        'Faltan las variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en tu entorno.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage('Email o contraseña incorrectos. Verificá tus credenciales.');
        return;
      }

      showToast('Sesión iniciada correctamente');
      navigate('/admin', { replace: true });
    } catch {
      setErrorMessage('No se pudo conectar con Supabase Auth.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col justify-center bg-[#FAF8F5] px-4 py-12 text-[#0F2537]">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2537]/70 hover:text-[#C85A32] transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Volver a la web pública</span>
        </Link>

        <div className="mt-5 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8 shadow-sm">
          <div className="border-b border-[#E5E0D8] pb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32]">
              HOTEL DYD · NECOCHEA
            </p>
            <h1 className="mt-1.5 font-sans text-2xl font-bold text-[#0F2537]">
              Panel de Administración
            </h1>
            <p className="mt-1 text-sm text-[#0F2537]/70">
              Ingresá con tu cuenta de recepción o administración.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <p className="font-semibold">Supabase no está configurado todavía.</p>
                <p className="mt-0.5 leading-relaxed">
                  Creá tu archivo <code className="font-mono">.env.local</code> a partir de{' '}
                  <code className="font-mono">.env.example</code> y ejecutá{' '}
                  <code className="font-mono">supabase/schema.sql</code> en tu proyecto.
                </p>
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/75">
                Email
              </span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 focus-within:border-[#0F2537]">
                <Mail size={16} className="text-[#0F2537]/50" aria-hidden="true" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hoteldydnecochea.com.ar"
                  className="w-full bg-transparent text-sm text-[#0F2537] focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2537]/75">
                Contraseña
              </span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 focus-within:border-[#0F2537]">
                <Lock size={16} className="text-[#0F2537]/50" aria-hidden="true" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-[#0F2537] focus:outline-none"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#C85A32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A94724] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
