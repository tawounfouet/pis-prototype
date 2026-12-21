import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import Panel from "@/components/dashboard/Panel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SECTIONS = [
  {
    key: "civil", title: "État civil", subtitle: "Qui je suis",
    fields: [
      { name: "firstName", label: "Prénom" },
      { name: "lastName", label: "Nom" },
      { name: "birthDate", label: "Date de naissance", type: "date" },
      { name: "birthPlace", label: "Lieu de naissance" },
      { name: "nationality", label: "Nationalité" },
      { name: "maritalStatus", label: "Situation familiale" },
    ],
  },
  {
    key: "contact", title: "Coordonnées", subtitle: "Comment me joindre",
    fields: [
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Téléphone", type: "tel" },
      { name: "address", label: "Adresse" },
      { name: "postalCode", label: "Code postal" },
      { name: "city", label: "Ville" },
      { name: "country", label: "Pays" },
    ],
  },
];
const NAMES = SECTIONS.flatMap((s) => s.fields.map((f) => f.name));

export default function Identite() {
  const { session, updateProfile } = useApp();
  const pick = () => Object.fromEntries(NAMES.map((n) => [n, session[n] || ""]));
  const [form, setForm] = useState(pick);
  const dirty = NAMES.some((n) => form[n] !== (session[n] || ""));

  const submit = (e) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) return toast.error("Prénom et nom sont requis.");
    updateProfile({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim() });
    toast.success("Identité mise à jour");
  };

  return (
    <form onSubmit={submit} data-testid="identite-page" className="flex flex-col gap-3 max-w-[1100px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Identité</h1>
          <p className="text-[15px] text-slate-700">État civil et coordonnées · données d'exemple modifiables</p>
        </div>
        <div className="flex gap-2">
          <button type="button" data-testid="identite-cancel-btn" disabled={!dirty} onClick={() => setForm(pick())} className="h-9 px-4 rounded-md border border-[var(--pis-border)] bg-white text-[13px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors">Annuler</button>
          <button type="submit" data-testid="identite-save-btn" disabled={!dirty} className="h-9 px-5 rounded-md bg-[var(--pis-green)] text-white text-[13px] font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity">Enregistrer</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {SECTIONS.map((s) => (
          <Panel key={s.key} testId={`identite-${s.key}`} title={s.title} subtitle={s.subtitle}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-4">
              {s.fields.map((f) => (
                <div key={f.name} className="grid gap-1.5">
                  <Label htmlFor={`id-${f.name}`}>{f.label}</Label>
                  <Input id={`id-${f.name}`} type={f.type || "text"} data-testid={`identite-${f.name}-input`} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </form>
  );
}
