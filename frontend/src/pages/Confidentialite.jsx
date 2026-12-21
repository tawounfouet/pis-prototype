import { useState } from "react";
import { Download, Trash2, HardDrive, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import Panel from "@/components/dashboard/Panel";

export default function Confidentialite() {
  const { session, events, goals, health, documents, finances, career, life, refs, resetData } = useApp();
  const [confirm, setConfirm] = useState(false);
  const { provider, ...profil } = session;

  const inventory = [
    { key: "events", label: "Événements", count: events.length },
    { key: "goals", label: "Objectifs", count: goals.length },
    { key: "health", label: "Éléments de santé", count: health.length },
    { key: "documents", label: "Documents", count: documents.length },
    { key: "files", label: "Pièces jointes", count: documents.filter((d) => d.file).length },
    { key: "finances", label: "Opérations financières", count: finances.length },
    { key: "career", label: "Postes", count: career.length },
    { key: "life", label: "Événements de vie", count: life.length },
  ];

  const exportData = () => {
    const data = { profil, evenements: events, objectifs: goals, sante: health, documents, finances, parcours: career, evenementsDeVie: life, referentiels: refs };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "pis-mes-donnees.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export téléchargé");
  };

  return (
    <div data-testid="confidentialite-page" className="flex flex-col gap-3 max-w-[1100px]">
      <div>
        <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Confidentialité</h1>
        <p className="text-[15px] text-slate-700">Où sont mes données, ce que je conserve et comment les récupérer ou les effacer</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        <Panel testId="privacy-storage" title="Où sont mes données" subtitle="État actuel de l'application">
          <ul className="flex flex-col gap-3 text-[13.5px] text-slate-800">
            <li className="flex items-start gap-3"><HardDrive size={18} className="mt-0.5 shrink-0 text-[var(--pis-green)]" /><span>Toutes mes informations et pièces jointes sont enregistrées <strong>dans ce navigateur uniquement</strong>. Rien n'est envoyé sur un serveur, et rien n'est visible depuis un autre appareil.</span></li>
            <li className="flex items-start gap-3"><ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber-600" /><span>La connexion est une <strong>démonstration</strong> : elle ne protège pas les données. Toute personne ayant accès à ce navigateur peut les consulter.</span></li>
            <li className="flex items-start gap-3"><Trash2 size={18} className="mt-0.5 shrink-0 text-slate-500" /><span>Vider les données de navigation de ce site efface aussi mes informations. Pensez à exporter une copie.</span></li>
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
        <Panel testId="privacy-actions" title="Mes données, mes choix" subtitle="L'export contient toutes mes informations au format JSON, sans les fichiers joints" className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-testid="privacy-export-btn" onClick={exportData} className="h-9 px-4 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Download size={15} /> Exporter mes données
            </button>
            <button type="button" data-testid="privacy-erase-btn" onClick={() => (confirm ? resetData() : setConfirm(true))} className={`h-9 px-4 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${confirm ? "bg-red-600 text-white" : "text-red-600 border border-red-200 hover:bg-red-50"}`}>
              <Trash2 size={15} /> {confirm ? "Confirmer : effacer mes données et pièces jointes" : "Effacer toutes mes données"}
            </button>
            {confirm && <span className="text-[12.5px] text-slate-600">L'application reviendra aux données d'exemple.</span>}
          </div>
        </Panel>
      </div>
    </div>
  );
}
