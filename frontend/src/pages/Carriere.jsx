import { useState } from "react";
import { Plus, Pencil, Briefcase } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { parseISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const monthFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { month: "short", year: "numeric" });

export default function Carriere() {
  const { career, addCareer, updateCareer, deleteCareer, refs } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null });
  const sorted = [...career].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div data-testid="carriere-page" className="flex flex-col gap-3 max-w-[900px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Parcours professionnel</h1>
          <p className="text-[15px] text-slate-700">Postes, employeurs et périodes · données d'exemple modifiables</p>
        </div>
        <button data-testid="career-add-btn" onClick={() => setDialog({ open: true, record: null })} className="shrink-0 flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter un poste
        </button>
      </div>
      <Panel testId="career-panel" title="Mes expériences" subtitle="Du poste actuel au plus ancien">
        <ul className="flex flex-col gap-0.5">
          {sorted.length === 0 && <li data-testid="career-empty" className="text-sm text-slate-500">Aucune expérience enregistrée.</li>}
          {sorted.map((c) => (
            <li key={c.id}>
              <button type="button" data-testid={`career-item-${c.id}`} onClick={() => setDialog({ open: true, record: c })} title="Modifier" className="group w-full flex items-start gap-4 text-left rounded-md px-2 py-3 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                <span className="shrink-0 w-10 h-10 rounded-md bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center"><Briefcase size={19} strokeWidth={1.7} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[15px] text-slate-900">{c.title}</span>
                  <span className="block text-[13px] text-slate-700">{c.company} · {c.type}</span>
                  {c.description && <span className="block text-[12.5px] text-slate-600 mt-0.5">{c.description}</span>}
                </span>
                <span data-testid={`career-period-${c.id}`} className={`shrink-0 text-[12px] font-semibold rounded px-2 py-1 ${c.endDate ? "bg-slate-100 text-slate-700" : "bg-[var(--pis-green-soft)] text-[var(--pis-green)]"}`}>
                  {monthFr(c.date)} – {c.endDate ? monthFr(c.endDate) : "aujourd'hui"}
                </span>
                <Pencil size={14} className="mt-1.5 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        record={dialog.record}
        defaults={{ title: "", company: "", date: "", endDate: "", description: "", type: refs.contractTypes[0] }}
        newTitle="Nouveau poste"
        editTitle="Modifier le poste"
        dateLabel="Date de début"
        select={{ name: "type", label: "Type de contrat", options: refs.contractTypes.map((c) => ({ value: c, label: c })) }}
        fields={[{ name: "company", label: "Employeur" }, { name: "endDate", label: "Date de fin (vide = en cours)", type: "date" }]}
        onSave={(f) => (f.id ? updateCareer(f.id, f) : addCareer(f))}
        onDelete={deleteCareer}
        testPrefix="career"
      />
    </div>
  );
}
