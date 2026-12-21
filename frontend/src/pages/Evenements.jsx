import { useState } from "react";
import { Plus, Pencil } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { parseISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const dayFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

export default function Evenements() {
  const { life, addLife, updateLife, deleteLife, refs } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null });
  const sorted = [...life].sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(sorted.map((l) => l.date.slice(0, 4)))];

  return (
    <div data-testid="evenements-page" className="flex flex-col gap-3 max-w-[900px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Événements de vie</h1>
          <p className="text-[15px] text-slate-700">Les grandes étapes de mon parcours · données d'exemple modifiables</p>
        </div>
        <button data-testid="life-add-btn" onClick={() => setDialog({ open: true, record: null })} className="shrink-0 flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter une étape
        </button>
      </div>
      <Panel testId="life-panel" title="Ma frise" subtitle="Du plus récent au plus ancien">
        {sorted.length === 0 && <p data-testid="life-empty" className="text-sm text-slate-500">Aucune étape enregistrée.</p>}
        {years.map((y) => (
          <div key={y} data-testid={`life-year-${y}`} className="flex gap-5 mt-3 first:mt-1">
            <div className="shrink-0 w-14 font-serif text-[19px] font-bold text-[var(--pis-green)] pt-1.5">{y}</div>
            <ul className="flex-1 min-w-0 flex flex-col gap-0.5 border-l-2 border-slate-200 pl-4">
              {sorted.filter((l) => l.date.startsWith(y)).map((l) => (
                <li key={l.id} className="relative">
                  <span className="absolute -left-[22px] top-4 w-[10px] h-[10px] rounded-full bg-white border-2 border-[var(--pis-green)]" />
                  <button type="button" data-testid={`life-item-${l.id}`} onClick={() => setDialog({ open: true, record: l })} title="Modifier" className="group w-full flex items-start gap-3 text-left rounded-md px-2 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-[14.5px] text-slate-900">{l.title}</span>
                      <span className="block text-[12.5px] text-slate-600">{dayFr(l.date)}{l.description ? ` · ${l.description}` : ""}</span>
                    </span>
                    <span className="shrink-0 text-[11.5px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-1">{l.category}</span>
                    <Pencil size={14} className="mt-1 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Panel>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        record={dialog.record}
        defaults={{ title: "", date: "", description: "", category: refs.lifeCategories[0] }}
        newTitle="Nouvelle étape de vie"
        editTitle="Modifier l'étape"
        select={{ name: "category", label: "Catégorie", options: refs.lifeCategories.map((c) => ({ value: c, label: c })) }}
        onSave={(f) => (f.id ? updateLife(f.id, f) : addLife(f))}
        onDelete={deleteLife}
        testPrefix="life"
      />
    </div>
  );
}
