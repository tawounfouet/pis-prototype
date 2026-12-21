import { useState } from "react";
import { Stethoscope, ClipboardCheck, BellRing, Plus, Pencil } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { parseISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const TYPES = [
  { value: "rdv", label: "Rendez-vous", subtitle: "Consultations et visites médicales", icon: Stethoscope },
  { value: "bilan", label: "Bilans & examens", subtitle: "Contrôles, analyses et résultats", icon: ClipboardCheck },
  { value: "rappel", label: "Rappels", subtitle: "Ce qu'il ne faut pas oublier", icon: BellRing },
];

const fullFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

export default function Sante() {
  const { health, addHealth, updateHealth, deleteHealth } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null, type: "rdv" });
  const openNew = (type) => setDialog({ open: true, record: null, type });

  return (
    <div data-testid="sante-page" className="flex flex-col gap-3 max-w-[1400px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Santé</h1>
          <p className="text-[15px] text-slate-700">Rendez-vous, bilans et rappels · données d'exemple modifiables</p>
        </div>
        <button data-testid="health-add-btn" onClick={() => openNew("rdv")} className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-start">
        {TYPES.map((t) => {
          const items = health.filter((h) => h.type === t.value);
          return (
            <Panel key={t.value} testId={`health-section-${t.value}`} title={t.label} subtitle={t.subtitle}>
              <ul className="flex flex-col gap-1">
                {items.length === 0 && <li data-testid={`health-empty-${t.value}`} className="text-sm text-slate-500 py-2">Rien pour le moment.</li>}
                {items.map((h) => (
                  <li key={h.id}>
                    <button type="button" data-testid={`health-item-${h.id}`} onClick={() => setDialog({ open: true, record: h, type: h.type })} className="group w-full flex items-start gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                      <t.icon size={16} className="mt-1 text-[var(--pis-green)] shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-[13.5px] text-slate-900 truncate">{h.title}</span>
                        <span className="block text-[12px] text-slate-600 truncate">{h.description}</span>
                        <span className="inline-block mt-1 text-[11.5px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-0.5">{fullFr(h.date)}</span>
                      </span>
                      <Pencil size={14} className="mt-1 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
              <button data-testid={`health-add-${t.value}-btn`} onClick={() => openNew(t.value)} className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--pis-green)] hover:underline">
                <Plus size={14} /> Ajouter
              </button>
            </Panel>
          );
        })}
      </div>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        record={dialog.record}
        defaults={{ title: "", date: "", description: "", type: dialog.type }}
        newTitle="Nouvel élément de santé"
        editTitle="Modifier l'élément"
        select={{ name: "type", label: "Type", options: TYPES }}
        onSave={(f) => (f.id ? updateHealth(f.id, f) : addHealth(f))}
        onDelete={deleteHealth}
        testPrefix="health"
      />
    </div>
  );
}
