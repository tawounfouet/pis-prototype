import { useState } from "react";
import { X, Plus, LogOut, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import Panel from "@/components/dashboard/Panel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const TIMEZONES = ["Europe/Paris", "Europe/London", "Europe/Copenhagen", "Africa/Douala", "America/New_York", "America/Montreal", "Asia/Tokyo"];

export default function Parametres() {
  const { session, updateProfile, context, events, goals, resetData, logout } = useApp();
  const [name, setName] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const zones = TIMEZONES.includes(session.timezone) ? TIMEZONES : [session.timezone, ...TIMEZONES];

  const addContext = (e) => {
    e.preventDefault();
    const label = name.trim();
    if (!label) return;
    if (session.contexts.some((c) => c.toLowerCase() === label.toLowerCase())) return toast.error("Ce contexte existe déjà.");
    updateProfile({ contexts: [...session.contexts, label] });
    setName("");
    toast.success("Contexte ajouté");
  };

  const removeContext = (c) => {
    const count = [...events, ...goals].filter((e) => e.context === c).length;
    if (c === context) return toast.error("Impossible de supprimer le contexte actif.");
    if (count) return toast.error(`Ce contexte contient ${count} événement(s) ou objectif(s). Déplacez-les ou supprimez-les d'abord.`);
    updateProfile({ contexts: session.contexts.filter((x) => x !== c) });
    toast.success("Contexte supprimé");
  };

  return (
    <div data-testid="parametres-page" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div>
        <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Paramètres</h1>
        <p className="text-[15px] text-slate-700">Préférences, contextes et données de l'application</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        <Panel testId="settings-preferences" title="Préférences" subtitle="Affichage et région">
          <div className="grid gap-1.5 mb-5">
            <Label htmlFor="set-tz">Fuseau horaire</Label>
            <select id="set-tz" data-testid="settings-timezone-select" value={session.timezone} onChange={(e) => { updateProfile({ timezone: e.target.value }); toast.success("Fuseau horaire mis à jour"); }} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm outline-none focus:border-[var(--pis-green)] transition-colors">
              {zones.map((z) => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <Label htmlFor="set-daily">Résumé du jour</Label>
              <p className="text-[12px] text-slate-600">Afficher la carte de résumé en haut du tableau de bord.</p>
            </div>
            <Switch id="set-daily" data-testid="settings-daily-switch" checked={!!session.showDaily} onCheckedChange={(v) => updateProfile({ showDaily: v })} />
          </div>
        </Panel>

        <Panel testId="settings-contexts" title="Contextes" subtitle="Les espaces qui organisent mes événements">
          <ul className="flex flex-col gap-1.5 mb-4">
            {session.contexts.map((c) => (
              <li key={c} data-testid={`settings-context-${c.toLowerCase()}`} className="flex items-center justify-between gap-3 border border-[var(--pis-border)] rounded-md px-3 py-2">
                <span className="text-[13.5px] font-semibold text-slate-900">{c}{c === context && <span className="ml-2 text-[11.5px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-0.5">actif</span>}</span>
                <button type="button" data-testid={`settings-context-remove-${c.toLowerCase()}`} onClick={() => removeContext(c)} title="Supprimer ce contexte" className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"><X size={15} /></button>
              </li>
            ))}
          </ul>
          <form onSubmit={addContext} className="flex gap-2">
            <Input data-testid="settings-context-input" placeholder="Nouveau contexte (ex. Associatif)" value={name} onChange={(e) => setName(e.target.value)} />
            <button type="submit" data-testid="settings-context-add-btn" className="shrink-0 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold flex items-center gap-1.5 hover:bg-[var(--pis-green)] hover:text-white transition-colors"><Plus size={15} /> Ajouter</button>
          </form>
        </Panel>

        <Panel testId="settings-data" title="Données & session" subtitle="Mes informations sont liées à mon compte" className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-testid="settings-reset-btn" onClick={() => { if (!confirmReset) return setConfirmReset(true); resetData("sample"); setConfirmReset(false); toast.success("Données d'exemple chargées"); }} className={`h-9 px-4 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${confirmReset ? "bg-red-600 text-white" : "text-red-600 border border-red-200 hover:bg-red-50"}`}>
              <RotateCcw size={15} /> {confirmReset ? "Confirmer : remplacer toutes mes informations par les exemples" : "Remplacer mes informations par des exemples"}
            </button>
            <button type="button" data-testid="settings-logout-btn" onClick={logout} className="h-9 px-4 rounded-md border border-[var(--pis-border)] bg-white text-sm font-semibold text-slate-700 flex items-center gap-2 hover:bg-slate-50 transition-colors">
              <LogOut size={15} /> Se déconnecter
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
