import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home, User, Users, Heart, Coins, Briefcase, GraduationCap, PersonStanding,
  FileText, CalendarDays, Database, ShieldCheck, Settings, ChevronsLeft, ChevronsRight,
} from "lucide-react";

export const NAV = [
  { to: "/", label: "Vue d'ensemble", icon: Home, id: "overview" },
  { to: "/identite", label: "Identité", icon: User, id: "identite" },
  { to: "/relations", label: "Relations & foyer", icon: Users, id: "relations" },
  { to: "/sante", label: "Santé", icon: Heart, id: "sante" },
  { to: "/finances", label: "Finances", icon: Coins, id: "finances" },
  { to: "/carriere", label: "Parcours professionnel", icon: Briefcase, id: "carriere" },
  { to: "/formation", label: "Formation", icon: GraduationCap, id: "formation" },
  { to: "/activites", label: "Activités", icon: PersonStanding, id: "activites" },
  { to: "/documents", label: "Documents", icon: FileText, id: "documents" },
  { to: "/evenements", label: "Événements de vie", icon: CalendarDays, id: "evenements" },
  { to: "/referentiels", label: "Référentiels", icon: Database, id: "referentiels" },
  { to: "/confidentialite", label: "Confidentialité", icon: ShieldCheck, id: "confidentialite" },
];

const STORAGE_KEY = "pis_sidebar_collapsed";
const readCollapsed = () => {
  try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch { return false; }
};

const Item = ({ to, label, icon: Icon, id, collapsed }) => (
  <NavLink
    to={to}
    end
    data-testid={`nav-${id}`}
    title={collapsed ? label : undefined}
    aria-label={label}
    className={({ isActive }) =>
      `flex items-center gap-3 py-2.5 rounded-lg text-[14px] whitespace-nowrap transition-colors duration-200 ${collapsed ? "justify-center px-0" : "px-3"} ${
        isActive ? "bg-[var(--pis-green)] text-white font-semibold" : "text-slate-200 hover:bg-white/5 hover:text-white"
      }`
    }
  >
    <Icon size={18} strokeWidth={1.8} className="shrink-0" />
    {!collapsed && label}
  </NavLink>
);

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    try { localStorage.setItem(STORAGE_KEY, next ? "1" : "0"); } catch {}
  };
  const Chevron = collapsed ? ChevronsRight : ChevronsLeft;

  return (
    <aside data-testid="sidebar" data-collapsed={collapsed} className={`hidden md:flex shrink-0 flex-col bg-[var(--pis-navy)] text-white h-screen sticky top-0 overflow-hidden transition-[width] duration-200 ${collapsed ? "w-[64px]" : "w-[230px]"}`}>
      <NavLink to="/" data-testid="sidebar-brand-link" aria-label="Vue d'ensemble" className={`flex items-center gap-3 pt-5 pb-7 hover:opacity-90 transition-opacity ${collapsed ? "justify-center px-0" : "px-4"}`}>
        <div className="w-11 h-11 shrink-0 rounded-lg bg-[var(--pis-green)] grid place-items-center font-bold text-lg tracking-tight">PIS</div>
        {!collapsed && <div className="text-[13px] font-semibold leading-tight">Personal<br />Information<br />System</div>}
      </NavLink>
      <nav className="flex-1 flex flex-col gap-1 px-2 overflow-y-auto overflow-x-hidden">
        {NAV.map((n) => <Item key={n.to} {...n} collapsed={collapsed} />)}
      </nav>
      <div className="flex flex-col gap-1 px-2 pb-4 pt-3 border-t border-white/10">
        <Item to="/parametres" label="Paramètres" icon={Settings} id="parametres" collapsed={collapsed} />
        <button
          type="button"
          data-testid="sidebar-toggle"
          onClick={toggle}
          aria-expanded={!collapsed}
          title={collapsed ? "Déplier le menu" : "Replier le menu"}
          aria-label={collapsed ? "Déplier le menu" : "Replier le menu"}
          className={`flex items-center gap-3 py-2.5 rounded-lg text-[14px] whitespace-nowrap text-slate-300 hover:bg-white/5 hover:text-white transition-colors duration-200 ${collapsed ? "justify-center px-0" : "px-3"}`}
        >
          <Chevron size={18} strokeWidth={1.8} className="shrink-0" />
          {!collapsed && "Replier le menu"}
        </button>
      </div>
    </aside>
  );
}
