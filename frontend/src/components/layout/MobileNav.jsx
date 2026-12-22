import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, Settings } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import GlobalSearch from "./GlobalSearch";
import { NAV } from "./Sidebar";

const ITEMS = [...NAV, { to: "/parametres", label: "Paramètres", icon: Settings, id: "parametres" }];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button data-testid="mobile-menu-trigger" aria-label="Ouvrir le menu" className="md:hidden -ml-1 p-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors">
          <Menu size={20} />
        </button>
      </SheetTrigger>
      <SheetContent side="left" data-testid="mobile-menu" className="w-[290px] p-0 bg-[var(--pis-navy)] text-white border-none flex flex-col">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <NavLink to="/" onClick={close} data-testid="mobile-brand-link" className="flex items-center gap-3 px-4 pt-5 pb-4">
          <div className="w-10 h-10 rounded-lg bg-[var(--pis-green)] grid place-items-center font-bold">PIS</div>
          <span className="text-[13px] font-semibold leading-tight">Personal Information System</span>
        </NavLink>
        <div className="px-3 pb-3 text-slate-900"><GlobalSearch mobile onPick={close} /></div>
        <nav className="flex-1 overflow-y-auto flex flex-col gap-1 px-2 pb-4">
          {ITEMS.map(({ to, label, icon: Icon, id }) => (
            <NavLink
              key={to} to={to} end onClick={close} data-testid={`mobile-nav-${id}`}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] transition-colors ${isActive ? "bg-[var(--pis-green)] font-semibold" : "text-slate-200 hover:bg-white/5"}`}
            >
              <Icon size={18} strokeWidth={1.8} /> {label}
            </NavLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
