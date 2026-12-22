import { useState } from "react";
import { Link } from "react-router-dom";
import { X, Plus } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import Panel from "@/components/dashboard/Panel";
import { Input } from "@/components/ui/input";

const ListEditor = ({ id, title, subtitle, values, usage, onChange }) => {
  const [name, setName] = useState("");
  const add = (e) => {
    e.preventDefault();
    const label = name.trim();
    if (!label) return;
    if (values.some((v) => v.toLowerCase() === label.toLowerCase())) return toast.error("Cette valeur existe déjà.");
    onChange([...values, label]);
    setName("");
    toast.success("Valeur ajoutée");
  };
  const remove = (v) => {
    const count = usage(v);
    if (count) return toast.error(`« ${v} » est utilisée par ${count} élément(s). Modifiez-les d'abord.`);
    if (values.length === 1) return toast.error("La liste doit garder au moins une valeur.");
    onChange(values.filter((x) => x !== v));
    toast.success("Valeur supprimée");
  };
  return (
    <Panel testId={`ref-${id}`} title={title} subtitle={subtitle}>
      <ul className="flex flex-wrap gap-2 mb-4">
        {values.map((v) => (
          <li key={v} data-testid={`ref-${id}-value-${v}`} className="flex items-center gap-1 border border-[var(--pis-border)] rounded-full pl-3 pr-1 py-1 text-[13px] font-semibold text-slate-900">
            {v}
            <span className="text-[11.5px] font-normal text-slate-500">· {usage(v)}</span>
            <button type="button" data-testid={`ref-${id}-remove-${v}`} onClick={() => remove(v)} title="Supprimer cette valeur" className="p-1 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"><X size={13} /></button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex gap-2">
        <Input data-testid={`ref-${id}-input`} placeholder="Nouvelle valeur" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" data-testid={`ref-${id}-add-btn`} className="shrink-0 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold flex items-center gap-1.5 hover:bg-[var(--pis-green)] hover:text-white transition-colors"><Plus size={15} /> Ajouter</button>
      </form>
    </Panel>
  );
};

export default function Referentiels() {
  const { refs, updateRefs, documents, life, career, finances, session } = useApp();
  const lists = [
    { id: "docCategories", title: "Catégories de documents", subtitle: "Utilisées dans la page Documents", usage: (v) => documents.filter((d) => d.category === v).length },
    { id: "lifeCategories", title: "Catégories d'événements de vie", subtitle: "Utilisées dans la page Événements de vie", usage: (v) => life.filter((l) => l.category === v).length },
    { id: "expenseCategories", title: "Catégories de dépenses", subtitle: "Utilisées dans le budget de la page Finances", usage: (v) => finances.filter((f) => f.type === "depense" && f.category === v).length },
    { id: "contractTypes", title: "Types de contrat", subtitle: "Utilisés dans le Parcours professionnel", usage: (v) => career.filter((c) => c.type === v).length },
  ];
  return (
    <div data-testid="referentiels-page" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div>
        <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Référentiels</h1>
        <p className="text-[15px] text-slate-700">Les listes de valeurs qui structurent mes informations · le chiffre indique le nombre d'éléments qui utilisent chaque valeur</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {lists.map((l) => <ListEditor key={l.id} {...l} values={refs[l.id]} onChange={(values) => updateRefs({ [l.id]: values })} />)}
        <Panel testId="ref-contexts" title="Contextes" subtitle="Organisent mes événements et objectifs">
          <ul className="flex flex-wrap gap-2 mb-4">
            {session.contexts.map((c) => <li key={c} className="border border-[var(--pis-border)] rounded-full px-3 py-1.5 text-[13px] font-semibold text-slate-900">{c}</li>)}
          </ul>
          <Link to="/parametres" data-testid="ref-contexts-link" className="text-[13px] font-semibold text-[var(--pis-green)] hover:underline">Gérer les contextes dans les Paramètres →</Link>
        </Panel>
      </div>
    </div>
  );
}
