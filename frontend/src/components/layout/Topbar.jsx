import { Home, ChevronRight, LogOut } from "lucide-react";
import GlobalSearch from "./GlobalSearch";
import { useLocation } from "react-router-dom";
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
    <header className="h-14 flex items-center justify-between px-5 bg-white border-b border-[var(--pis-border)]">
      <div className="flex items-center gap-2 text-sm" data-testid="breadcrumb">
        <Home size={17} className="text-slate-600" />
        <ChevronRight size={14} className="text-slate-400" />
        <span className="font-semibold text-slate-800">{current}</span>
      </div>
      <div className="flex items-center gap-4">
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
