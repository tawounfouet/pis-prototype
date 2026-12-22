import { useRef, useState } from "react";
import { Download, Upload, Trash2, HardDrive, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import Panel from "@/components/dashboard/Panel";
import { parseBackup } from "@/lib/backup";

export default function Confidentialite() {
  const { session, events, goals, health, documents, finances, career, life, relations, education, activities, refs, resetData, importData } = useApp();
  const [pending, setPending] = useState(null);
  const fileRef = useRef(null);
  const [confirm, setConfirm] = useState(false);
  const { initials, ...profil } = session;

  const inventory = [
    { key: "events", label: "Événements", count: events.length },
    { key: "goals", label: "Objectifs", count: goals.length },
    { key: "health", label: "Éléments de santé", count: health.length },
    { key: "documents", label: "Documents", count: documents.length },
    { key: "files", label: "Pièces jointes", count: documents.filter((d) => d.file).length },
    { key: "finances", label: "Opérations financières", count: finances.length },
    { key: "career", label: "Postes", count: career.length },
    { key: "life", label: "Événements de vie", count: life.length },
    { key: "relations", label: "Relations", count: relations.length },
    { key: "education", label: "Formations", count: education.length },
    { key: "activities", label: "Séances de sport", count: activities.length },
  ];

  const exportData = () => {
    const data = { format: "pis-export", version: 1, profil, evenements: events, objectifs: goals, sante: health, documents, finances, parcours: career, evenementsDeVie: life, relations, formation: education, activites: activities, referentiels: refs };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "pis-mes-donnees.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export téléchargé");
  };

  const pickBackup = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("Fichier trop volumineux pour une sauvegarde PIS.");
    try {
      setPending({ name: file.name, ...parseBackup(await file.text()) });
    } catch (err) {
      setPending(null);
      toast.error(err.message);
    }
  };
  const restore = () => {
    importData(pending.entries);
    setPending(null);
    toast.success("Sauvegarde importée");
  };

  return (
    <div data-testid="confidentialite-page" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div>
        <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Confidentialité</h1>
        <p className="text-[15px] text-slate-700">Où sont mes données, ce que je conserve et comment les récupérer ou les effacer</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        <Panel testId="privacy-storage" title="Où sont mes données" subtitle="État actuel de l'application">
          <ul className="flex flex-col gap-3 text-[13.5px] text-slate-800">
            <li className="flex items-start gap-3"><HardDrive size={18} className="mt-0.5 shrink-0 text-[var(--pis-green)]" /><span>Mes informations sont enregistrées <strong>en ligne, liées à mon compte</strong> : je les retrouve sur tous mes appareils et aucun autre compte ne peut les voir.</span></li>
            <li className="flex items-start gap-3"><ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber-600" /><span>Une <strong>copie par compte</strong> est aussi gardée dans ce navigateur. Sur un appareil partagé, une personne ayant accès à ce navigateur pourrait la lire même après ma déconnexion.</span></li>
            <li className="flex items-start gap-3"><Trash2 size={18} className="mt-0.5 shrink-0 text-slate-500" /><span>Les <strong>fichiers joints</strong> à mes documents restent uniquement dans le navigateur où je les ai ajoutés : ils ne suivent pas sur un autre appareil.</span></li>
          </ul>
        </Panel>
        <Panel testId="privacy-inventory" title="Ce que je conserve" subtitle="Nombre d'éléments enregistrés par domaine">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {inventory.map((i) => (
              <li key={i.key} className="flex items-center justify-between border-b border-[var(--pis-border)] pb-1.5 text-[13px] text-slate-800">
                {i.label}<span data-testid={`privacy-count-${i.key}`} className="font-bold text-slate-900">{i.count}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel testId="privacy-actions" title="Mes données, mes choix" subtitle="L'export contient toutes mes informations au format JSON, sans les fichiers joints. Il peut être importé dans un autre navigateur." className="lg:col-span-2">
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" data-testid="privacy-import-input" onChange={pickBackup} />
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-testid="privacy-export-btn" onClick={exportData} className="h-9 px-4 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Download size={15} /> Exporter mes données
            </button>
            <button type="button" data-testid="privacy-import-btn" onClick={() => fileRef.current.click()} className="h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] bg-white text-sm font-semibold flex items-center gap-2 hover:bg-[var(--pis-green)] hover:text-white transition-colors">
              <Upload size={15} /> Importer une sauvegarde
            </button>
            <button type="button" data-testid="privacy-erase-btn" onClick={() => { if (!confirm) return setConfirm(true); resetData("empty"); setConfirm(false); toast.success("Toutes vos informations ont été effacées"); }} className={`h-9 px-4 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${confirm ? "bg-red-600 text-white" : "text-red-600 border border-red-200 hover:bg-red-50"}`}>
              <Trash2 size={15} /> {confirm ? "Confirmer : effacer mes données et pièces jointes" : "Effacer toutes mes données"}
            </button>
            {confirm && <span className="text-[12.5px] text-slate-600">Votre espace sera vidé, en ligne et dans ce navigateur. Votre compte reste actif.</span>}
          </div>
          {pending && (
            <div data-testid="privacy-import-confirm" className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-3">
              <p className="flex-1 min-w-[260px] text-[13px] text-slate-800"><strong>{pending.name}</strong> contient {pending.count} élément(s). L'import <strong>remplace</strong> les informations actuelles de mon compte et retire les pièces jointes existantes.</p>
              <button type="button" data-testid="privacy-import-cancel-btn" onClick={() => setPending(null)} className="h-9 px-4 rounded-md border border-[var(--pis-border)] bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">Annuler</button>
              <button type="button" data-testid="privacy-import-confirm-btn" onClick={restore} className="h-9 px-4 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Remplacer mes données</button>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
