import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const empty = { title: "", date: "", description: "" };

export default function AddEventDialog() {
  const { addEvent } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) return toast.error("Titre et date sont requis.");
    addEvent({ ...form, title: form.title.trim() });
    toast.success("Événement ajouté");
    setForm(empty);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button data-testid="add-event-btn" className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
          <CalendarPlus size={16} /> Ajouter un événement
        </button>
      </DialogTrigger>
      <DialogContent data-testid="add-event-dialog">
        <DialogHeader><DialogTitle className="font-serif">Nouvel événement</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-1.5"><Label htmlFor="ev-title">Titre</Label><Input id="ev-title" data-testid="event-title-input" value={form.title} onChange={set("title")} /></div>
          <div className="grid gap-1.5"><Label htmlFor="ev-date">Date</Label><Input id="ev-date" type="date" data-testid="event-date-input" value={form.date} onChange={set("date")} /></div>
          <div className="grid gap-1.5"><Label htmlFor="ev-desc">Description</Label><Textarea id="ev-desc" data-testid="event-description-input" value={form.description} onChange={set("description")} /></div>
          <DialogFooter>
            <button type="submit" data-testid="event-submit-btn" className="h-9 px-5 rounded-md bg-[var(--pis-green)] text-white text-sm font-semibold hover:opacity-90 transition-opacity">Enregistrer</button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
