import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RecordDialog({ open, onOpenChange, record, defaults, newTitle, editTitle, select, onSave, onDelete, testPrefix, dateLabel = "Date", dateRequired = true, number, fields = [], titleLabel = "Titre" }) {
  const [form, setForm] = useState(defaults);
  const [confirm, setConfirm] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const shownFields = fields.filter((f) => !f.showIf || f.showIf(form));

  useEffect(() => {
    if (!open) return;
    setForm(record || defaults);
    setConfirm(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, record]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error(`Le champ « ${titleLabel} » est requis.`);
    if (dateRequired && !form.date) return toast.error("La date est requise.");
    if (number && !(Number(form[number.name]) > 0)) return toast.error(`Le champ « ${number.label} » doit être supérieur à 0.`);
    onSave({ ...form, title: form.title.trim(), ...(number ? { [number.name]: Number(form[number.name]) } : {}) });
    toast.success(form.id ? "Modifications enregistrées" : "Ajout enregistré");
    onOpenChange(false);
  };

  const remove = () => {
    if (!confirm) return setConfirm(true);
    onDelete(form.id);
    toast.success("Élément supprimé");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid={`${testPrefix}-dialog`}>
        <DialogHeader><DialogTitle className="font-serif" data-testid={`${testPrefix}-dialog-title`}>{form.id ? editTitle : newTitle}</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-1.5"><Label htmlFor={`${testPrefix}-title`}>{titleLabel}</Label><Input id={`${testPrefix}-title`} data-testid={`${testPrefix}-title-input`} value={form.title} onChange={set("title")} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5"><Label htmlFor={`${testPrefix}-date`}>{dateLabel}</Label><Input id={`${testPrefix}-date`} type="date" data-testid={`${testPrefix}-date-input`} value={form.date} onChange={set("date")} /></div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${testPrefix}-${select.name}`}>{select.label}</Label>
              <select id={`${testPrefix}-${select.name}`} data-testid={`${testPrefix}-${select.name}-select`} value={form[select.name]} onChange={set(select.name)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm outline-none focus:border-[var(--pis-green)] transition-colors">
                {select.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
          {shownFields.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {shownFields.map((f) => (
                <div key={f.name} className="grid gap-1.5">
                  <Label htmlFor={`${testPrefix}-${f.name}`}>{f.label}</Label>
                  {f.options ? (
                    <select id={`${testPrefix}-${f.name}`} data-testid={`${testPrefix}-${f.name}-select`} value={form[f.name]} onChange={set(f.name)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm outline-none focus:border-[var(--pis-green)] transition-colors">
                      {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <Input id={`${testPrefix}-${f.name}`} type={f.type || "text"} data-testid={`${testPrefix}-${f.name}-input`} value={form[f.name]} onChange={set(f.name)} />
                  )}
                </div>
              ))}
            </div>
          )}
          {number && <div className="grid gap-1.5"><Label htmlFor={`${testPrefix}-${number.name}`}>{number.label}</Label><Input id={`${testPrefix}-${number.name}`} type="number" min="0" step="0.01" data-testid={`${testPrefix}-${number.name}-input`} value={form[number.name]} onChange={set(number.name)} /></div>}
          <div className="grid gap-1.5"><Label htmlFor={`${testPrefix}-desc`}>Description</Label><Textarea id={`${testPrefix}-desc`} data-testid={`${testPrefix}-description-input`} value={form.description} onChange={set("description")} /></div>
          <DialogFooter className="sm:justify-between gap-2">
            {form.id ? (
              <button type="button" data-testid={`${testPrefix}-delete-btn`} onClick={remove} className={`h-9 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${confirm ? "bg-red-600 text-white" : "text-red-600 hover:bg-red-50"}`}>
                <Trash2 size={15} /> {confirm ? "Confirmer la suppression" : "Supprimer"}
              </button>
            ) : <span />}
            <button type="submit" data-testid={`${testPrefix}-submit-btn`} className="h-9 px-5 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Enregistrer</button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
