import { Link } from "react-router-dom";
import { Sun, CalendarDays, HeartPulse } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TODAY } from "@/data/mock";
import { shortFr, toISO } from "@/lib/dates";

const HEALTH_LABELS = { rdv: "Rendez-vous", bilan: "Bilan", rappel: "Rappel" };
const rowClass = "w-full flex items-center gap-2.5 text-left rounded-md px-1.5 py-1 hover:bg-white/70 transition-colors duration-200";

export default function DailySummary() {
  const { session, events, timeline, health, setContext, setEditingId } = useApp();
  if (!session.showDaily) return null;

  const today = toISO(TODAY);
  const weekEnd = toISO(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 6));
  const todays = [...events.map((e) => ({ ...e, editable: true })), ...timeline].filter((e) => e.date === today);
  const reminders = health.filter((h) => h.date >= today && h.date <= weekEnd);
  const open = (e) => { setContext(e.context); if (e.editable) setEditingId(e.id); };

  return (
    <section data-testid="daily-summary" className="pis-card rounded-lg border border-[var(--pis-green)]/30 bg-[var(--pis-green-soft)]/60 p-4">
      <div className="flex items-center gap-2.5 mb-3">
        <Sun size={20} className="text-[var(--pis-green)]" />
        <h2 className="font-serif text-[19px] font-bold text-slate-900 leading-tight">Résumé du jour</h2>
        <span data-testid="daily-summary-count" className="text-[12px] text-slate-600">{todays.length} événement(s) aujourd'hui · {reminders.length} rappel(s) santé cette semaine</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">Aujourd'hui</div>
          {todays.length === 0 && <p data-testid="daily-events-empty" className="text-sm text-slate-600 px-1.5">Rien de prévu aujourd'hui.</p>}
          {todays.map((e) => (
            <button key={e.id} type="button" data-testid={`daily-event-${e.id}`} onClick={() => open(e)} className={rowClass}>
              <CalendarDays size={15} className="shrink-0 text-[var(--pis-green)]" />
              <span className="min-w-0 flex-1 text-[13px] font-semibold text-slate-900 truncate">{e.title}</span>
              <span className="shrink-0 text-[11.5px] text-slate-600">{e.context}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">Santé · 7 prochains jours</div>
          {reminders.length === 0 && <p data-testid="daily-health-empty" className="text-sm text-slate-600 px-1.5">Aucun rappel santé cette semaine.</p>}
          {reminders.map((h) => (
            <Link key={h.id} to="/sante" data-testid={`daily-health-${h.id}`} className={rowClass}>
              <HeartPulse size={15} className="shrink-0 text-[var(--pis-green)]" />
              <span className="min-w-0 flex-1 text-[13px] font-semibold text-slate-900 truncate">{h.title}</span>
              <span className="shrink-0 text-[11.5px] text-slate-600">{HEALTH_LABELS[h.type]} · {shortFr(h.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
