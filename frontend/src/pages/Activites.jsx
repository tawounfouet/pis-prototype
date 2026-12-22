import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Pencil, Activity, Route, Timer } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useApp } from "@/context/AppContext";
import { SPORTS, TODAY } from "@/data/mock";
import { parseISO, shortFr, toISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const km = (n) => `${n.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} km`;
const hm = (min) => (min >= 60 ? `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, "0")}` : `${Math.round(min)} min`);
const sum = (items, k) => items.reduce((t, i) => t + (Number(i[k]) || 0), 0);
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dayFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { weekday: "short" });

const Total = ({ icon: Icon, label, value, testId }) => (
  <div className="pis-card flex items-center gap-4 bg-white border border-[var(--pis-border)] rounded-lg px-3 py-3">
    <div className="w-11 h-11 rounded-md bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center"><Icon size={22} strokeWidth={1.7} /></div>
    <div>
      <div className="text-[13px] font-semibold text-slate-800">{label}</div>
      <div data-testid={testId} className="text-[19px] font-bold text-slate-900 leading-tight">{value}</div>
    </div>
  </div>
);

export default function Activites() {
  const { session, updateProfile, activities, addActivity, updateActivity, deleteActivity } = useApp();
  const [targetInput, setTargetInput] = useState(String(session.weeklyKmTarget || ""));
  const [monday, setMonday] = useState(addDays(TODAY, -((TODAY.getDay() + 6) % 7)));
  const [dialog, setDialog] = useState({ open: false, record: null });
  const start = toISO(monday);
  const end = toISO(addDays(monday, 6));
  const week = activities.filter((a) => a.date >= start && a.date <= end).sort((a, b) => b.date.localeCompare(a.date));
  const today = toISO(TODAY);
  const target = Number(session.weeklyKmTarget) || 0;
  const distance = sum(week, "distance");
  const pct = target ? Math.round((distance / target) * 100) : 0;
  const saveTarget = (e) => {
    e.preventDefault();
    const value = Number(targetInput);
    if (targetInput !== "" && !(value >= 0)) return toast.error("L'objectif doit être un nombre positif.");
    updateProfile({ weeklyKmTarget: value || 0 });
    toast.success(value ? "Objectif hebdomadaire enregistré" : "Objectif hebdomadaire retiré");
  };
  const save = (f) => {
    const data = { ...f, duration: Number(f.duration) || 0 };
    if (f.id) updateActivity(f.id, data);
    else addActivity(data);
  };

  return (
    <div data-testid="activites-page" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Activités</h1>
          <p className="text-[15px] text-slate-700">Séances de sport et total de la semaine</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 h-9 px-1 rounded-md border border-[var(--pis-border)] bg-white">
            <button data-testid="activities-prev-week" onClick={() => setMonday(addDays(monday, -7))} title="Semaine précédente" className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronLeft size={16} /></button>
            <span data-testid="activities-week" className="w-[190px] text-center text-[13px] font-semibold">Semaine du {shortFr(start)} au {shortFr(end)}</span>
            <button data-testid="activities-next-week" onClick={() => setMonday(addDays(monday, 7))} title="Semaine suivante" className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronRight size={16} /></button>
          </div>
          <button data-testid="activity-add-btn" onClick={() => setDialog({ open: true, record: null })} className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
            <Plus size={16} /> Ajouter une séance
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Total testId="activities-total-sessions" icon={Activity} label="Séances" value={week.length} />
        <Total testId="activities-total-distance" icon={Route} label="Distance de la semaine" value={km(distance)} />
        <Total testId="activities-total-duration" icon={Timer} label="Durée de la semaine" value={hm(sum(week, "duration"))} />
      </div>
      <Panel testId="activities-target" title="Objectif de la semaine" subtitle="Distance visée chaque semaine, tous sports confondus">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex-1 min-w-[260px]">
            {target ? (
              <>
                <div className="flex items-baseline justify-between text-[13px] mb-1.5">
                  <span data-testid="activities-target-progress" className="font-semibold text-slate-900">{km(distance)} sur {km(target)} · {pct} %</span>
                  <span data-testid="activities-target-remaining" className={distance >= target ? "font-semibold text-[var(--pis-green)]" : "text-slate-600"}>{distance >= target ? "Objectif atteint" : `Encore ${km(target - distance)}`}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 overflow-hidden"><div className="h-full rounded-full bg-[var(--pis-green)] transition-[width] duration-300" style={{ width: `${Math.min(pct, 100)}%` }} /></div>
              </>
            ) : <p data-testid="activities-target-none" className="text-sm text-slate-500">Aucun objectif défini. Indiquez une distance pour suivre votre progression.</p>}
          </div>
          <form onSubmit={saveTarget} className="flex items-center gap-2">
            <Input type="number" min="0" step="0.5" data-testid="activities-target-input" aria-label="Objectif hebdomadaire en kilomètres" value={targetInput} onChange={(e) => setTargetInput(e.target.value)} className="w-[90px]" />
            <span className="text-[13px] text-slate-600">km / semaine</span>
            <button type="submit" data-testid="activities-target-save-btn" className="h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold hover:bg-[var(--pis-green)] hover:text-white transition-colors">Enregistrer</button>
          </form>
        </div>
      </Panel>
      <Panel testId="activities-panel" title="Séances de la semaine" subtitle="Cliquer sur une séance pour la modifier ou la supprimer">
        <ul className="flex flex-col gap-0.5">
          {week.length === 0 && <li data-testid="activities-empty" className="text-sm text-slate-500 py-2">Aucune séance cette semaine.</li>}
          {week.map((a) => (
            <li key={a.id}>
              <button type="button" data-testid={`activity-item-${a.id}`} onClick={() => setDialog({ open: true, record: a })} title="Modifier" className="group w-full flex items-center gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                <span className="shrink-0 w-[86px] text-center text-[12px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-1 capitalize">{dayFr(a.date)} {shortFr(a.date)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[13.5px] text-slate-900 truncate">{a.title}</span>
                  <span className="block text-[12px] text-slate-600 truncate">{[a.sport, a.description].filter(Boolean).join(" · ")}</span>
                </span>
                {a.duration > 0 && <span className="shrink-0 text-[12.5px] text-slate-600">{hm(a.duration)}</span>}
                <span className="shrink-0 w-[70px] text-right text-[13.5px] font-semibold text-slate-900">{km(a.distance)}</span>
                <Pencil size={14} className="shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        record={dialog.record}
        defaults={{ title: "", date: today >= start && today <= end ? today : start, sport: SPORTS[0], distance: "", duration: "", description: "" }}
        newTitle="Nouvelle séance"
        editTitle="Modifier la séance"
        select={{ name: "sport", label: "Sport", options: SPORTS.map((s) => ({ value: s, label: s })) }}
        number={{ name: "distance", label: "Distance (km)" }}
        fields={[{ name: "duration", label: "Durée (minutes, facultatif)", type: "number" }]}
        onSave={save}
        onDelete={deleteActivity}
        testPrefix="activity"
      />
    </div>
  );
}
