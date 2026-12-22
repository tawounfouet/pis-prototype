import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import EventDialog from "@/components/dashboard/EventDialog";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const Centered = ({ children, testId }) => (
  <div data-testid={testId} className="min-h-screen grid place-items-center bg-[var(--pis-bg)] p-6 text-center text-slate-700">{children}</div>
);

export default function AppLayout() {
  const { authLoaded, signedIn, status, retry, logout, session, events, editingId, setEditingId } = useApp();
  if (!authLoaded) return null;
  if (!signedIn) return <Navigate to="/sign-in" replace />;
  if (status === "error") {
    return (
      <Centered testId="data-error">
        <div>
          <p className="font-serif text-xl font-bold text-slate-900">Impossible de charger vos informations</p>
          <p className="mt-2 text-sm">Vérifiez votre connexion internet puis réessayez.</p>
          <div className="mt-5 flex justify-center gap-3">
            <button data-testid="data-retry-btn" onClick={retry} className="h-9 px-5 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Réessayer</button>
            <button data-testid="data-error-logout-btn" onClick={logout} className="h-9 px-5 rounded-md border border-[var(--pis-border)] bg-white text-sm font-semibold hover:bg-slate-50 transition-colors">Se déconnecter</button>
          </div>
        </div>
      </Centered>
    );
  }
  if (!session) return <Centered testId="data-loading"><p className="text-sm">Chargement de vos informations…</p></Centered>;

  const editing = events.find((e) => e.id === editingId);
  return (
    <div className="flex min-h-screen bg-[var(--pis-bg)]">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar />
        <main className="flex-1 min-w-0 p-3 sm:p-5 lg:px-6"><Outlet /></main>
      </div>
      <EventDialog open={!!editing} onOpenChange={(o) => !o && setEditingId(null)} event={editing} />
    </div>
  );
}
