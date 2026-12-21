import { Home, ChevronRight, Search, LogOut } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { NAV } from "./Sidebar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Topbar() {
  const { session, logout } = useApp();
  const { pathname } = useLocation();
  const current = pathname === "/" ? "Tableau de bord" : NAV.find((n) => n.to === pathname)?.label || "Paramètres";
  const initials = `${session.firstName[0]}${session.lastName[0]}`;

  return (
    <header className="h-14 flex items-center justify-between px-5 bg-white border-b border-[var(--pis-border)]">
      <div className="flex items-center gap-2 text-sm" data-testid="breadcrumb">
        <Home size={17} className="text-slate-600" />
        <ChevronRight size={14} className="text-slate-400" />
        <span className="font-semibold text-slate-800">{current}</span>
      </div>
      <div className="flex items-center gap-4">
        <label className="hidden sm:flex items-center gap-2 w-[300px] h-9 px-3 rounded-md border border-[var(--pis-border)] bg-white focus-within:border-[var(--pis-green)] transition-colors">
          <Search size={16} className="text-slate-500" />
          <input data-testid="global-search-input" placeholder="Rechercher dans mes informations..." className="flex-1 text-sm outline-none bg-transparent placeholder:text-slate-500" />
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button data-testid="user-menu-trigger" className="w-9 h-9 rounded-full bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">{initials}</button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{session.firstName} {session.lastName}<div className="text-xs font-normal text-slate-500">{session.email}</div></DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="logout-btn" onClick={logout}><LogOut size={14} className="mr-2" />Se déconnecter</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
