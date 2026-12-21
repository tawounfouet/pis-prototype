import { PersonStanding, GraduationCap, Laptop } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Panel from "./Panel";

const ICONS = { run: PersonStanding, cert: GraduationCap, laptop: Laptop };

export default function Goals() {
  const { goals } = useApp();
  return (
    <Panel testId="goals-panel" title="Objectifs" subtitle="Mes objectifs en cours et leur avancement">
      <ul className="flex flex-col gap-1.5">
        {goals.map((g) => {
          const Icon = ICONS[g.icon];
          return (
            <li key={g.id} data-testid={`goal-${g.id}`} className="flex items-center gap-4">
              <span className="w-9 h-7 rounded bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center"><Icon size={16} /></span>
              <span className="w-[160px] lg:w-[200px] text-[13px] font-semibold text-slate-900 truncate">{g.title}</span>
              <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="pis-bar h-full rounded-full bg-[var(--pis-green)]" style={{ width: `${g.progress}%` }} />
              </div>
              <span data-testid={`goal-${g.id}-progress`} className="w-10 text-right text-[12px] text-slate-700">{g.progress} %</span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
