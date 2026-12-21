import { useApp } from "@/context/AppContext";
import { shortFr } from "@/lib/dates";
import Panel from "./Panel";

export default function Timeline() {
  const { contextTimeline: timeline } = useApp();
  return (
    <Panel testId="timeline-panel" title="Chronologie personnelle" subtitle="Mes activités et événements récents">
      {timeline.length === 0 && <p data-testid="timeline-empty" className="text-sm text-slate-500">Aucune activité récente dans ce contexte.</p>}
      <ol className="relative mt-4 ml-2">
        {timeline.map((t, i) => (
          <li key={t.id} data-testid={`timeline-item-${t.id}`} className="relative flex items-start gap-5 pb-6 last:pb-2">
            {i < timeline.length - 1 && <span className="absolute left-[4px] top-3 bottom-0 w-[2px] bg-slate-300" />}
            <span className={`relative z-10 mt-2 w-[10px] h-[10px] rounded-full border-2 border-[var(--pis-green)] ${i === 0 ? "bg-[var(--pis-green)]" : "bg-white"}`} />
            <span className="shrink-0 w-[70px] text-center text-[13px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-2 py-1">{shortFr(t.date)}</span>
            <div className="min-w-0">
              <div className="font-semibold text-[15px] text-slate-900">{t.title}</div>
              <div className="text-[12.5px] text-slate-600">{t.description}</div>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
