import { NavLink } from "react-router-dom";
import {
  Home, User, Users, Heart, Coins, Briefcase, GraduationCap, PersonStanding,
  FileText, CalendarDays, Database, ShieldCheck, Settings,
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

const Item = ({ to, label, icon: Icon, id }) => (
  <NavLink
    to={to}
    end
    data-testid={`nav-${id}`}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] transition-colors duration-200 ${
        isActive ? "bg-[var(--pis-green)] text-white font-semibold" : "text-slate-200 hover:bg-white/5 hover:text-white"
      }`
    }
  >
    <Icon size={18} strokeWidth={1.8} />
    {label}
  </NavLink>
);

export default function Sidebar() {
  return (
    <aside data-testid="sidebar" className="hidden md:flex w-[230px] shrink-0 flex-col bg-[var(--pis-navy)] text-white h-screen sticky top-0">
      <div className="flex items-center gap-3 px-4 pt-5 pb-7">
        <div className="w-11 h-11 rounded-lg bg-[var(--pis-green)] grid place-items-center font-bold text-lg tracking-tight">PIS</div>
        <div className="text-[13px] font-semibold leading-tight">Personal<br />Information<br />System</div>
      </div>
      <nav className="flex-1 flex flex-col gap-1 px-2 overflow-y-auto">
        {NAV.map((n) => <Item key={n.to} {...n} />)}
      </nav>
      <div className="px-2 pb-5 pt-3 border-t border-white/10">
        <Item to="/parametres" label="Paramètres" icon={Settings} id="parametres" />
      </div>
    </aside>
  );
}
