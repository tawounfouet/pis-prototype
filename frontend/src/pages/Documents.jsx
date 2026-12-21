import { useState } from "react";
import { FileText, Flag, Plus } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DOC_CATEGORIES } from "@/data/mock";
import { parseISO } from "@/lib/dates";
import { docStatus } from "@/lib/documents";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const BADGE = {
  expired: "bg-red-100 text-red-700",
  soon: "bg-amber-100 text-amber-800",
  flagged: "bg-amber-100 text-amber-800",
  ok: "bg-[var(--pis-green-soft)] text-[var(--pis-green)]",
};
const fullFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

export default function Documents() {
  const { documents, addDocument, updateDocument, deleteDocument } = useApp();
  const [dialog, setDialog] = useState({ open: false, record: null });
  const [onlyCheck, setOnlyCheck] = useState(false);
  const rows = documents.map((d) => ({ ...d, status: docStatus(d) }));
  const toCheck = rows.filter((d) => d.status.check).length;
  const shown = rows.filter((d) => !onlyCheck || d.status.check).sort((a, b) => b.status.check - a.status.check);

  return (
    <div data-testid="documents-page" className="flex flex-col gap-3 max-w-[1100px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Documents</h1>
          <p className="text-[15px] text-slate-700">Pièces, contrats et justificatifs · données d'exemple modifiables</p>
        </div>
        <button data-testid="document-add-btn" onClick={() => setDialog({ open: true, record: null })} className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <Plus size={16} /> Ajouter un document
        </button>
      </div>
      <Panel testId="documents-panel" title="Mes documents" subtitle="Un document est signalé s'il est expiré, s'il expire dans les 30 jours ou si je l'ai marqué à vérifier">
        <div className="flex items-center gap-2 mb-3">
          <button data-testid="documents-filter-all" onClick={() => setOnlyCheck(false)} className={`h-8 px-3 rounded-full text-[12.5px] font-semibold transition-colors ${!onlyCheck ? "bg-[var(--pis-green)] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>Tous ({rows.length})</button>
          <button data-testid="documents-filter-check" onClick={() => setOnlyCheck(true)} className={`h-8 px-3 rounded-full text-[12.5px] font-semibold transition-colors ${onlyCheck ? "bg-[var(--pis-green)] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>À vérifier ({toCheck})</button>
        </div>
        <ul className="flex flex-col divide-y divide-[var(--pis-border)]">
          {shown.length === 0 && <li data-testid="documents-empty" className="text-sm text-slate-500 py-3">Aucun document à afficher.</li>}
          {shown.map((d) => (
            <li key={d.id} data-testid={`document-row-${d.id}`} className="flex items-center gap-2 py-1">
              <button type="button" data-testid={`document-item-${d.id}`} onClick={() => setDialog({ open: true, record: documents.find((x) => x.id === d.id) })} title="Modifier le document" className="flex-1 min-w-0 flex items-center gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                <FileText size={18} className="shrink-0 text-[var(--pis-green)]" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[13.5px] text-slate-900 truncate">{d.title}</span>
                  <span className="block text-[12px] text-slate-600 truncate">{d.category}{d.description ? ` · ${d.description}` : ""}</span>
                </span>
                <span data-testid={`document-expiry-${d.id}`} className="hidden sm:block shrink-0 w-[150px] text-[12.5px] text-slate-700">{d.date ? `Expire le ${fullFr(d.date)}` : "Sans expiration"}</span>
                <span data-testid={`document-status-${d.id}`} className={`shrink-0 w-[104px] text-center text-[11.5px] font-semibold rounded px-1.5 py-1 ${BADGE[d.status.key]}`}>{d.status.label}</span>
              </button>
              <button type="button" data-testid={`document-flag-${d.id}`} onClick={() => updateDocument(d.id, { flagged: !d.flagged })} aria-pressed={!!d.flagged} title={d.flagged ? "Retirer le signalement" : "Marquer à vérifier"} className={`p-1.5 rounded transition-colors ${d.flagged ? "text-amber-600 bg-amber-50" : "text-slate-400 hover:text-amber-600 hover:bg-amber-50"}`}>
                <Flag size={16} fill={d.flagged ? "currentColor" : "none"} />
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((s) => ({ ...s, open }))}
        record={dialog.record}
        defaults={{ title: "", date: "", description: "", category: DOC_CATEGORIES[0], flagged: false }}
        newTitle="Nouveau document"
        editTitle="Modifier le document"
        dateLabel="Date d'expiration (facultatif)"
        dateRequired={false}
        select={{ name: "category", label: "Catégorie", options: DOC_CATEGORIES.map((c) => ({ value: c, label: c })) }}
        onSave={(f) => (f.id ? updateDocument(f.id, f) : addDocument(f))}
        onDelete={deleteDocument}
        testPrefix="document"
      />
    </div>
  );
}
