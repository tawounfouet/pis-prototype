import { useState } from "react";
import { PersonStanding, GraduationCap, Laptop, Plus, CircleCheck, Circle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import GoalDialog from "./GoalDialog";
import Panel from "./Panel";

const ICONS = { run: PersonStanding, cert: GraduationCap, laptop: Laptop };

export default function Goals() {
  const { contextGoals: goals, updateGoal } = useApp();
  const [dialog, setDialog] = useState({ open: false, goal: null });
  return (
    <Panel testId="goals-panel" title="Objectifs" subtitle="Mes objectifs en cours et leur avancement">
      <ul className="flex flex-col gap-0.5">
        {goals.length === 0 && <li data-testid="goals-empty" className="text-sm text-slate-500">Aucun objectif dans ce contexte.</li>}
        {goals.map((g) => {
          const Icon = ICONS[g.icon] || Laptop;
          const pct = g.done ? 100 : g.progress;
          const Check = g.done ? CircleCheck : Circle;
          return (
            <li key={g.id} data-testid={`goal-${g.id}`} className="flex items-center gap-2">
              <button type="button" data-testid={`goal-${g.id}-edit-btn`} onClick={() => setDialog({ open: true, goal: g })} title="Modifier l'objectif" className="flex-1 min-w-0 flex items-center gap-4 text-left rounded-md px-1 py-1 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                <span className="w-9 h-7 shrink-0 rounded bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center"><Icon size={16} /></span>
                <span className={`w-[150px] lg:w-[190px] text-[13px] font-semibold truncate ${g.done ? "line-through text-slate-500" : "text-slate-900"}`}>{g.title}</span>
                <span className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                  <span className="pis-bar block h-full rounded-full bg-[var(--pis-green)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
                </span>
                <span data-testid={`goal-${g.id}-progress`} className="w-14 text-right text-[12px] text-slate-700">{g.done ? "Terminé" : `${pct} %`}</span>
              </button>
              <button type="button" data-testid={`goal-${g.id}-done-btn`} onClick={() => updateGoal(g.id, { done: !g.done })} title={g.done ? "Rouvrir l'objectif" : "Marquer comme terminé"} aria-pressed={!!g.done} className={`p-1 rounded-full transition-colors ${g.done ? "text-[var(--pis-green)]" : "text-slate-400 hover:text-[var(--pis-green)]"}`}>
                <Check size={18} />
              </button>
            </li>
          );
        })}
      </ul>
      <button data-testid="goal-add-btn" onClick={() => setDialog({ open: true, goal: null })} className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--pis-green)] hover:underline">
        <Plus size={14} /> Ajouter un objectif
      </button>
      <GoalDialog open={dialog.open} onOpenChange={(open) => setDialog((d) => ({ ...d, open }))} goal={dialog.goal} />
    </Panel>
  );
}
