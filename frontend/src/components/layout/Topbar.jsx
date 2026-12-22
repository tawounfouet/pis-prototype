import { Home, ChevronRight, LogOut } from "lucide-react";
import GlobalSearch from "./GlobalSearch";
import { Link, useLocation } from "react-router-dom";
import MobileNav from "./MobileNav";
import { useApp } from "@/context/AppContext";
import { NAV } from "./Sidebar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Topbar() {
  const { session, logout, sync, accountEmail } = useApp();
  const SYNC = { saved: "Enregistré en ligne", saving: "Enregistrement…", offline: "Hors ligne · copie dans ce navigateur", error: "Non enregistré en ligne" };
  const { pathname } = useLocation();
  const current = pathname === "/" ? "Tableau de bord" : NAV.find((n) => n.to === pathname)?.label || "Paramètres";
  const { initials } = session;

  return (
    <header className="sticky top-0 z-30 h-14 flex items-center justify-between gap-3 px-3 sm:px-5 bg-white border-b border-[var(--pis-border)]">
      <div className="flex items-center gap-2 text-sm min-w-0" data-testid="breadcrumb">
        <MobileNav />
        <Link to="/" data-testid="breadcrumb-home-link" aria-label="Tableau de bord" className="p-1 rounded text-slate-600 hover:text-[var(--pis-green)] transition-colors"><Home size={17} /></Link>
        <ChevronRight size={14} className="text-slate-400 shrink-0" />
        <span className="font-semibold text-slate-800 truncate">{current}</span>
      </div>
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <span data-testid="sync-status" data-sync={sync} className={`hidden lg:block text-[12px] ${sync === "saved" || sync === "saving" ? "text-slate-500" : "text-amber-700 font-semibold"}`}>{SYNC[sync]}</span>
        <GlobalSearch />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button data-testid="user-menu-trigger" className="w-9 h-9 rounded-full bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">{initials}</button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{session.firstName} {session.lastName}<div data-testid="account-email" className="text-xs font-normal text-slate-500">{accountEmail}</div></DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="logout-btn" onClick={logout}><LogOut size={14} className="mr-2" />Se déconnecter</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
