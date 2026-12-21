import { useState } from "react";
import { Plus, Pencil, Home, Users, Cake } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TODAY } from "@/data/mock";
import { nextBirthday, parseISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const GROUPS = [
  { value: "foyer", label: "Foyer", title: "Mon foyer", subtitle: "Les personnes qui vivent avec moi", icon: Home },
  { value: "proche", label: "Proche", title: "Mes proches", subtitle: "Famille, amis et contacts importants", icon: Users },
];
const dayFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

export default function Relations() {
  const { relations, addRelation, updateRelation, deleteRelation } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null, group: "proche" });
  const openNew = (group) => setDialog({ open: true, record: null, group });

  return (
    <div data-testid="relations-page" className="flex flex-col gap-3 max-w-[1100px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Relations & foyer</h1>
          <p className="text-[15px] text-slate-700">Foyer, proches et anniversaires · données d'exemple modifiables</p>
        </div>
        <button data-testid="relation-add-btn" onClick={() => openNew("proche")} className="shrink-0 flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter une personne
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {GROUPS.map((g) => {
          const people = relations.filter((r) => r.group === g.value);
          return (
            <Panel key={g.value} testId={`relations-section-${g.value}`} title={g.title} subtitle={g.subtitle}>
              <ul className="flex flex-col gap-0.5">
                {people.length === 0 && <li data-testid={`relations-empty-${g.value}`} className="text-sm text-slate-500 py-2">Personne pour le moment.</li>}
                {people.map((r) => {
                  const next = r.date ? nextBirthday(r.date, TODAY) : null;
                  return (
                    <li key={r.id}>
                      <button type="button" data-testid={`relation-item-${r.id}`} onClick={() => setDialog({ open: true, record: r, group: r.group })} title="Modifier" className="group w-full flex items-start gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                        <span className="shrink-0 w-9 h-9 rounded-full bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center text-[13px] font-bold">{r.title[0].toUpperCase()}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-[13.5px] text-slate-900 truncate">{r.title}</span>
                          <span className="block text-[12px] text-slate-600 truncate">{[r.relation, r.phone, r.description].filter(Boolean).join(" · ")}</span>
                        </span>
                        <span data-testid={`relation-birthday-${r.id}`} className="shrink-0 flex items-center gap-1.5 text-[12px] text-slate-700">
                          {next ? <><Cake size={14} className="text-[var(--pis-green)]" />{dayFr(r.date)} · {next.days === 0 ? "aujourd'hui" : `dans ${next.days} j`} ({next.age} ans)</> : "Anniversaire non renseigné"}
                        </span>
                        <Pencil size={14} className="mt-1 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button data-testid={`relation-add-${g.value}-btn`} onClick={() => openNew(g.value)} className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--pis-green)] hover:underline">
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
        defaults={{ title: "", date: "", relation: "", phone: "", description: "", group: dialog.group }}
        newTitle="Nouvelle personne"
        editTitle="Modifier la personne"
        titleLabel="Nom"
        dateLabel="Date de naissance (facultatif)"
        dateRequired={false}
        select={{ name: "group", label: "Groupe", options: GROUPS }}
        fields={[{ name: "relation", label: "Lien (ex. Sœur, Ami)" }, { name: "phone", label: "Téléphone", type: "tel" }]}
        onSave={(f) => (f.id ? updateRelation(f.id, f) : addRelation(f))}
        onDelete={deleteRelation}
        testPrefix="relation"
      />
    </div>
  );
}
