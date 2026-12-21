import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import EventDialog from "./EventDialog";

export default function AddEventDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button data-testid="add-event-btn" onClick={() => setOpen(true)} className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
        <CalendarPlus size={16} /> Ajouter un événement
      </button>
      <EventDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
