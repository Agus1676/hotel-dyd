import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Mail } from 'lucide-react';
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
      setErrorMessage('Faltan las variables de Supabase en tu entorno.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage('Email o contraseña incorrectos.');
        return;
      }

      showToast('Bienvenido al panel de DYD Hotel');
      navigate('/admin', { replace: true });
    } catch {
      setErrorMessage('No se pudo conectar con Supabase Auth.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col justify-center bg-[#FAF8F5] px-4 py-12 text-[#181A1B]">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6266] hover:text-[#181A1B] transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Volver a DYD Hotel</span>
        </Link>

        <div className="mt-5 rounded-[20px] border border-[#EAE5DC] bg-white p-6 sm:p-8 shadow-sm">
          <div className="border-b border-[#EAE5DC] pb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A97E]">
              DYD HOTEL · NECOCHEA
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#181A1B]">
              Acceso al Panel
            </h1>
            <p className="mt-1 text-sm text-[#5C6266]">
              Ingresá con tu cuenta de administración.
            </p>
          </div>

          {errorMessage && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6266]">
                Email
              </span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 focus-within:border-[#181A1B]">
                <Mail size={16} className="text-[#5C6266]" aria-hidden="true" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hoteldydnecochea.com.ar"
                  className="w-full bg-transparent text-sm text-[#181A1B] focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6266]">
                Contraseña
              </span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3.5 py-2.5 focus-within:border-[#181A1B]">
                <Lock size={16} className="text-[#5C6266]" aria-hidden="true" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-[#181A1B] focus:outline-none"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-full bg-[#181A1B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2C3033] disabled:opacity-60"
            >
              {submitting ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
