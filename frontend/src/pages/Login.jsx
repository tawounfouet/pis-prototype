import { useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { DEMO_CREDENTIALS } from "@/data/mock";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
);

export default function Login() {
  const { session, loginWithPassword, loginWithGoogle } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  if (session) return <Navigate to="/" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (!loginWithPassword(email, password)) toast.error("Email ou mot de passe incorrect.");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[var(--pis-bg)]">
      <div className="hidden lg:flex flex-col justify-between bg-[var(--pis-navy)] text-white p-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-[var(--pis-green)] grid place-items-center font-bold text-lg">PIS</div>
          <span className="font-semibold">Personal Information System</span>
        </div>
        <div className="pis-rise">
          <h1 className="font-serif text-5xl font-bold leading-tight">Toute votre vie,<br />bien organisée.</h1>
          <p className="mt-5 text-slate-300 max-w-md">Identité, santé, finances, carrière, documents : centralisez et gouvernez vos informations personnelles en un seul endroit.</p>
        </div>
        <p className="text-xs text-slate-400">Privé · usage personnel</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} data-testid="login-form" className="pis-rise w-full max-w-sm bg-white border border-[var(--pis-border)] rounded-xl p-8 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-slate-900">Connexion</h2>
          <p className="text-sm text-slate-600 mt-1 mb-6">Accédez à votre espace personnel.</p>
          <button type="button" data-testid="google-login-btn" onClick={loginWithGoogle} className="w-full h-10 flex items-center justify-center gap-2 border border-[var(--pis-border)] rounded-md text-sm font-semibold hover:bg-slate-50 transition-colors">
            <GoogleIcon /> Continuer avec Google
          </button>
          <div className="flex items-center gap-3 my-5 text-xs text-slate-400"><span className="flex-1 h-px bg-slate-200" />ou<span className="flex-1 h-px bg-slate-200" /></div>
          <div className="grid gap-1.5 mb-4"><Label htmlFor="email">Email</Label><Input id="email" type="email" data-testid="login-email-input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="grid gap-1.5 mb-6"><Label htmlFor="pwd">Mot de passe</Label><Input id="pwd" type="password" data-testid="login-password-input" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          <button type="submit" data-testid="login-submit-btn" className="w-full h-10 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Se connecter</button>
          <p data-testid="demo-credentials-hint" className="mt-5 text-xs text-slate-500 bg-[var(--pis-green-soft)] rounded p-2.5">Démo : {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}</p>
        </form>
      </div>
    </div>
  );
}
