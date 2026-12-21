import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const empty = { title: "", icon: "laptop", progress: 0 };
export const GOAL_KINDS = [
  { value: "run", label: "Sport" },
  { value: "cert", label: "Formation" },
  { value: "laptop", label: "Projet" },
];

export default function GoalDialog({ open, onOpenChange, goal }) {
  const { session, context, addGoal, updateGoal, deleteGoal } = useApp();
  const [form, setForm] = useState(empty);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(goal || { ...empty, context });
    setConfirm(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, goal]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Le titre est requis.");
    const data = { ...form, title: form.title.trim(), progress: Number(form.progress) };
    if (form.id) updateGoal(form.id, data);
    else addGoal(data);
    toast.success(form.id ? "Objectif mis à jour" : "Objectif ajouté");
    onOpenChange(false);
  };

  const remove = () => {
    if (!confirm) return setConfirm(true);
    deleteGoal(form.id);
    toast.success("Objectif supprimé");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="goal-dialog">
        <DialogHeader><DialogTitle className="font-serif">{form.id ? "Modifier l'objectif" : "Nouvel objectif"}</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-1.5"><Label htmlFor="goal-title">Titre</Label><Input id="goal-title" data-testid="goal-title-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="goal-context">Contexte</Label>
            <select id="goal-context" data-testid="goal-context-select" value={form.context} onChange={(e) => setForm({ ...form, context: e.target.value })} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm outline-none focus:border-[var(--pis-green)] transition-colors">
              {session.contexts.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="goal-kind">Catégorie</Label>
            <select id="goal-kind" data-testid="goal-kind-select" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm outline-none focus:border-[var(--pis-green)] transition-colors">
              {GOAL_KINDS.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
            </select>
          </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="goal-progress">Avancement : <span data-testid="goal-progress-value" className="font-semibold text-[var(--pis-green)]">{form.progress} %</span></Label>
            <input id="goal-progress" type="range" min="0" max="100" step="5" data-testid="goal-progress-input" value={form.progress} onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })} className="w-full accent-[var(--pis-green)]" />
          </div>
          <DialogFooter className="sm:justify-between gap-2">
            {form.id ? (
              <button type="button" data-testid="goal-delete-btn" onClick={remove} className={`h-9 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${confirm ? "bg-red-600 text-white" : "text-red-600 hover:bg-red-50"}`}>
                <Trash2 size={15} /> {confirm ? "Confirmer la suppression" : "Supprimer"}
              </button>
            ) : <span />}
            <button type="submit" data-testid="goal-submit-btn" className="h-9 px-5 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Enregistrer</button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
