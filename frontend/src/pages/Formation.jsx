import { useState } from "react";
import { Plus, Pencil, GraduationCap, BadgeCheck, BookOpen } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { parseISO } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const TYPES = [
  { value: "diplome", label: "Diplôme", title: "Diplômes", subtitle: "Mes titres et diplômes", icon: GraduationCap },
  { value: "certification", label: "Certification", title: "Certifications", subtitle: "Obtenues, en cours ou visées", icon: BadgeCheck },
  { value: "formation", label: "Formation", title: "Formations", subtitle: "Cours et stages suivis", icon: BookOpen },
];
const STATUSES = ["Validé", "En cours", "Prévu"];
const BADGE = {
  "Validé": "bg-[var(--pis-green-soft)] text-[var(--pis-green)]",
  "En cours": "bg-amber-100 text-amber-800",
  "Prévu": "bg-slate-100 text-slate-700",
};
const monthFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { month: "short", year: "numeric" });

export default function Formation() {
  const { education, addEducation, updateEducation, deleteEducation } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null, type: "formation" });
  const openNew = (type) => setDialog({ open: true, record: null, type });
  const sorted = [...education].sort((a, b) => (b.date || "9999").localeCompare(a.date || "9999"));

  return (
    <div data-testid="formation-page" className="flex flex-col gap-3 max-w-[1400px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Formation</h1>
          <p className="text-[15px] text-slate-700">Diplômes, certifications et formations · données d'exemple modifiables</p>
        </div>
        <button data-testid="education-add-btn" onClick={() => openNew("formation")} className="shrink-0 flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-start">
        {TYPES.map((t) => {
          const items = sorted.filter((e) => e.type === t.value);
          return (
            <Panel key={t.value} testId={`education-section-${t.value}`} title={t.title} subtitle={t.subtitle}>
              <ul className="flex flex-col gap-0.5">
                {items.length === 0 && <li data-testid={`education-empty-${t.value}`} className="text-sm text-slate-500 py-2">Rien pour le moment.</li>}
                {items.map((e) => (
                  <li key={e.id}>
                    <button type="button" data-testid={`education-item-${e.id}`} onClick={() => setDialog({ open: true, record: e, type: e.type })} title="Modifier" className="group w-full flex items-start gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                      <t.icon size={17} className="mt-0.5 text-[var(--pis-green)] shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-[13.5px] text-slate-900">{e.title}</span>
                        <span className="block text-[12px] text-slate-600">{[e.organisme, e.date ? monthFr(e.date) : "Date à définir", e.description].filter(Boolean).join(" · ")}</span>
                      </span>
                      <span data-testid={`education-status-${e.id}`} className={`shrink-0 text-[11.5px] font-semibold rounded px-1.5 py-1 ${BADGE[e.status] || BADGE["Prévu"]}`}>{e.status}</span>
                      <Pencil size={14} className="mt-1 shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
              <button data-testid={`education-add-${t.value}-btn`} onClick={() => openNew(t.value)} className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--pis-green)] hover:underline">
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
        defaults={{ title: "", date: "", organisme: "", description: "", status: "Prévu", type: dialog.type }}
        newTitle="Nouvelle formation"
        editTitle="Modifier la formation"
        titleLabel="Intitulé"
        dateLabel="Date (obtention ou début)"
        dateRequired={false}
        select={{ name: "type", label: "Type", options: TYPES }}
        fields={[{ name: "status", label: "Statut", options: STATUSES }, { name: "organisme", label: "Organisme" }]}
        onSave={(f) => (f.id ? updateEducation(f.id, f) : addEducation(f))}
        onDelete={deleteEducation}
        testPrefix="education"
      />
    </div>
  );
}
