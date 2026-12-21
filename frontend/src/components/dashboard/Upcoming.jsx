import { CalendarDays } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { shortFr, toISO } from "@/lib/dates";
import { TODAY } from "@/data/mock";
import MiniCalendar from "./MiniCalendar";
import Panel from "./Panel";

export default function Upcoming() {
  const { events } = useApp();
  const upcoming = events.filter((e) => e.date >= toISO(TODAY));
  return (
    <Panel testId="upcoming-panel" title="À venir" subtitle="Mes prochains événements">
      <div className="flex flex-col sm:flex-row gap-4">
        <ul className="flex-1 flex flex-col gap-3 max-h-[170px] overflow-y-auto pr-1">
          {upcoming.length === 0 && <li className="text-sm text-slate-500">Aucun événement à venir.</li>}
          {upcoming.map((e) => (
            <li key={e.id} data-testid={`upcoming-item-${e.id}`} className="flex items-start gap-3">
              <CalendarDays size={16} className="mt-1.5 text-[var(--pis-green)] shrink-0" />
              <span className="shrink-0 w-[58px] text-center text-[12px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-1">{shortFr(e.date)}</span>
              <div className="min-w-0">
                <div className="font-semibold text-[13px] text-slate-900 truncate">{e.title}</div>
                <div className="text-[11.5px] text-slate-600 truncate">{e.description}</div>
              </div>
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
