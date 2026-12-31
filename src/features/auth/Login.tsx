import React, { useState } from "react";
import { isAxiosError } from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;

  React.useEffect(() => {
    if (isAuthenticated) navigate(from || "/dashboard", { replace: true });
  }, [from, isAuthenticated, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await login(email.trim(), password);
      navigate(from || "/dashboard", { replace: true });
    } catch (cause) {
      const message = isAxiosError<{ detail?: string }>(cause)
        ? cause.response?.data?.detail
        : cause instanceof Error ? cause.message : undefined;
      setError(message || "Échec de la connexion. Vérifiez vos identifiants et réessayez.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.04)] ring-1 ring-slate-200/50 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden bg-slate-50/40 p-10 lg:flex lg:flex-col border-r border-slate-100 relative">
          <div>
            <BrandMark />
          </div>

          <div className="flex flex-1 flex-col justify-center pr-8">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Your App
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
              Plateforme personalisée pour vos besoins.
            </p>
          </div>

          {/* Ancre en bas : Footer discret */}
          <div className="mt-auto">
            <p className="text-sm font-medium text-slate-400">
              Accès sécurisé et audité
            </p>
          </div>
        </div>

        {/* Panneau de droite : Formulaire ultra-épuré */}
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
          <BrandMark className="mb-10 lg:hidden" />

          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Connexion
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Accédez à votre espace de travail.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="agent@gmail.mg"
              autoComplete="email"
              required
            />
            <Input
              label="Mot de passe"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  aria-pressed={showPassword}
                  className="rounded p-1 text-slate-500 transition-colors hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

            <div className="pt-4 space-y-3">
              <Button
                type="submit"
                size="lg"
                className="w-full shadow-sm"
                isLoading={isSubmitting}
              >
                <LockKeyhole size={18} className="mr-2" />
                Se connecter
              </Button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
