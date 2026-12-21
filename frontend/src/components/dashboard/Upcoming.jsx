import { CalendarDays, Pencil } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { shortFr, toISO } from "@/lib/dates";
import { TODAY } from "@/data/mock";
import MiniCalendar from "./MiniCalendar";
import Panel from "./Panel";

export default function Upcoming() {
  const { contextEvents, setEditingId } = useApp();
  const upcoming = contextEvents.filter((e) => e.date >= toISO(TODAY));
  return (
    <Panel testId="upcoming-panel" title="À venir" subtitle="Mes prochains événements">
      <div className="flex flex-col sm:flex-row gap-4">
        <ul className="flex-1 flex flex-col gap-1 max-h-[170px] overflow-y-auto pr-1">
          {upcoming.length === 0 && <li data-testid="upcoming-empty" className="text-sm text-slate-500">Aucun événement à venir dans ce contexte.</li>}
          {upcoming.map((e) => (
            <li key={e.id}>
              <button type="button" data-testid={`upcoming-item-${e.id}`} onClick={() => setEditingId(e.id)} title="Ouvrir, modifier ou supprimer" className="group w-full flex items-start gap-3 text-left rounded-md px-1.5 py-1.5 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                <CalendarDays size={16} className="mt-1.5 text-[var(--pis-green)] shrink-0" />
                <span className="shrink-0 w-[58px] text-center text-[12px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-1">{shortFr(e.date)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[13px] text-slate-900 truncate">{e.title}</span>
                  <span className="block text-[11.5px] text-slate-600 truncate">{e.description}</span>
                </span>
                <Pencil size={14} className="mt-1.5 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
              </button>
            </li>
          ))}
        </ul>
        <div className="sm:w-[170px] sm:border-l border-[var(--pis-border)] sm:pl-4">
          <MiniCalendar eventDates={new Set(upcoming.map((e) => e.date))} />
        </div>
      </div>
    </Panel>
  );
}
