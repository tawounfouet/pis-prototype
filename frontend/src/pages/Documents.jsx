import { useRef, useState } from "react";
import { FileText, Flag, Plus, Paperclip, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { parseISO } from "@/lib/dates";
import { docStatus } from "@/lib/documents";
import { saveFile, getFile, deleteFile } from "@/lib/files";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";

const BADGE = {
  expired: "bg-red-100 text-red-700",
  soon: "bg-amber-100 text-amber-800",
  flagged: "bg-amber-100 text-amber-800",
  ok: "bg-[var(--pis-green-soft)] text-[var(--pis-green)]",
};
const MAX_SIZE = 15 * 1024 * 1024;
const fullFr = (s) => parseISO(s).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

export default function Documents() {
  const { documents, addDocument, updateDocument, deleteDocument, refs } = useApp();
  const inputRef = useRef(null);
  const targetRef = useRef(null);

  const pickFor = (doc) => { targetRef.current = doc; inputRef.current.click(); };
  const attach = async (e) => {
    const file = e.target.files[0];
    const doc = targetRef.current;
    e.target.value = "";
    if (!file || !doc) return;
    if (file.type !== "application/pdf" && !file.type.startsWith("image/")) return toast.error("Seuls les PDF et les images sont acceptés.");
    if (file.size > MAX_SIZE) return toast.error("Fichier trop volumineux (15 Mo maximum).");
    try {
      const id = doc.file?.id || crypto.randomUUID();
      await saveFile(id, file);
      updateDocument(doc.id, { file: { id, name: file.name, type: file.type, size: file.size } });
      toast.success("Pièce jointe enregistrée dans ce navigateur");
    } catch {
      toast.error("Impossible d'enregistrer le fichier dans ce navigateur.");
    }
  };
  const openFile = async (doc) => {
    const win = window.open("", "_blank");
    const blob = await getFile(doc.file.id).catch(() => null);
    if (!blob) { win?.close(); return toast.error("Fichier introuvable dans ce navigateur."); }
    const url = URL.createObjectURL(blob);
    if (win) win.location.href = url;
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const detach = (doc) => {
    deleteFile(doc.file.id).catch(() => {});
    updateDocument(doc.id, { file: null });
    toast.success("Pièce jointe retirée");
  };
  const removeDocument = (id) => {
    const doc = documents.find((d) => d.id === id);
    if (doc?.file) deleteFile(doc.file.id).catch(() => {});
    deleteDocument(id);
  };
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
      <Panel testId="documents-panel" title="Mes documents" subtitle="Un document est signalé s'il est expiré, s'il expire dans les 30 jours ou si je l'ai marqué à vérifier. Les pièces jointes restent dans ce navigateur.">
        <input ref={inputRef} type="file" accept="application/pdf,image/*" className="hidden" data-testid="document-file-input" onChange={attach} />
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
                <span data-testid={`document-expiry-${d.id}`} className="hidden lg:block shrink-0 w-[150px] text-[12.5px] text-slate-700">{d.date ? `Expire le ${fullFr(d.date)}` : "Sans expiration"}</span>
                <span data-testid={`document-status-${d.id}`} className={`shrink-0 w-[104px] text-center text-[11.5px] font-semibold rounded px-1.5 py-1 ${BADGE[d.status.key]}`}>{d.status.label}</span>
              </button>
              {d.file ? (
                <span className="flex items-center shrink-0 rounded bg-slate-100">
                  <button type="button" data-testid={`document-open-file-${d.id}`} onClick={() => openFile(d)} title={`Ouvrir ${d.file.name}`} className="flex items-center gap-1.5 max-w-[150px] px-2 py-1.5 text-[12px] font-semibold text-slate-800 hover:text-[var(--pis-green)] transition-colors">
                    <Paperclip size={14} className="shrink-0" /><span className="truncate">{d.file.name}</span>
                  </button>
                  <button type="button" data-testid={`document-remove-file-${d.id}`} onClick={() => detach(d)} title="Retirer la pièce jointe" className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><X size={13} /></button>
                </span>
              ) : (
                <button type="button" data-testid={`document-attach-${d.id}`} onClick={() => pickFor(d)} title="Joindre un scan ou un PDF" className="shrink-0 flex items-center gap-1.5 px-2 py-1.5 rounded text-[12px] font-semibold text-slate-500 hover:text-[var(--pis-green)] hover:bg-[var(--pis-green-soft)]/60 transition-colors">
                  <Upload size={14} /> Joindre
                </button>
              )}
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
        defaults={{ title: "", date: "", description: "", category: refs.docCategories[0], flagged: false }}
        newTitle="Nouveau document"
        editTitle="Modifier le document"
        dateLabel="Date d'expiration (facultatif)"
        dateRequired={false}
        select={{ name: "category", label: "Catégorie", options: refs.docCategories.map((c) => ({ value: c, label: c })) }}
        onSave={(f) => (f.id ? updateDocument(f.id, f) : addDocument(f))}
        onDelete={removeDocument}
        testPrefix="document"
      />
    </div>
  );
}
