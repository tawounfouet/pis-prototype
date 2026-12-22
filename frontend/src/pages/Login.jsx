import { Navigate } from "react-router-dom";
import { SignIn, SignUp, useAuth } from "@clerk/react";

export default function Login({ mode = "sign-in" }) {
  const { isLoaded, isSignedIn } = useAuth();
  if (isLoaded && isSignedIn) return <Navigate to="/" replace />;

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
        <p className="text-xs text-slate-400">Chaque compte ne voit que ses propres informations.</p>
      </div>
      <div data-testid="auth-page" className="flex items-center justify-center p-4 py-10">
        {mode === "sign-up"
          ? <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
          : <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" withSignUp />}
      </div>
    </div>
  );
}
