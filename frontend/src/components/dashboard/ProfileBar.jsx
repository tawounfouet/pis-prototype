import { MapPin, Clock, Layers, ChevronDown } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Sep = () => <span className="hidden lg:block w-px h-6 bg-[var(--pis-border)]" />;

export default function ProfileBar() {
  const { session, context, setContext } = useApp();
  return (
    <div data-testid="profile-bar" className="pis-card flex flex-wrap items-center gap-x-6 gap-y-2 bg-white border border-[var(--pis-border)] rounded-lg px-3 py-2.5">
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-[var(--pis-green)] text-white text-sm font-semibold grid place-items-center">
          {session.firstName[0]}{session.lastName[0]}
        </div>
        <Sep />
        <span data-testid="profile-name" className="font-semibold text-[16px] text-slate-900">{session.firstName} {session.lastName}</span>
      </div>
      <Sep />
      <span className="flex items-center gap-2 text-sm text-slate-700"><MapPin size={16} />{session.country}</span>
      <span className="flex items-center gap-2 text-sm text-slate-700"><Clock size={16} />{session.timezone}</span>
      <Sep />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button data-testid="context-selector" className="ml-auto flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 transition-colors">
            <Layers size={16} /> Contexte actif : <span className="font-semibold text-[var(--pis-green)]">{context}</span>
            <ChevronDown size={16} className="ml-6" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {session.contexts.map((c) => (
            <DropdownMenuItem key={c} data-testid={`context-option-${c.toLowerCase()}`} onClick={() => setContext(c)}>{c}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
