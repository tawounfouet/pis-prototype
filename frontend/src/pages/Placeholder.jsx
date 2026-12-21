import { Link, useLocation } from "react-router-dom";
import { Construction } from "lucide-react";
import { NAV } from "@/components/layout/Sidebar";
import { lifeDomains } from "@/data/mock";

export default function Placeholder() {
  const { pathname } = useLocation();
  const key = pathname.slice(1);
  const label = NAV.find((n) => n.to === pathname)?.label || lifeDomains.find((d) => d.key === key)?.label || "Paramètres";
  return (
    <div data-testid="placeholder-page" className="pis-card bg-white border border-[var(--pis-border)] rounded-lg p-10 max-w-3xl">
      <Construction className="text-[var(--pis-green)] mb-4" size={32} />
      <h1 className="font-serif text-2xl font-bold text-slate-900">{label}</h1>
      <p className="text-slate-600 mt-2">Cette section sera bientôt disponible.</p>
      <Link to="/" data-testid="back-dashboard-link" className="inline-block mt-6 text-sm font-semibold text-[var(--pis-green)] hover:underline">← Retour au tableau de bord</Link>
    </div>
  );
}
