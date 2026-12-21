import { useApp } from "@/context/AppContext";
import RecordDialog from "@/components/RecordDialog";

export default function EventDialog({ open, onOpenChange, event }) {
  const { session, context, addEvent, updateEvent, deleteEvent } = useApp();
  return (
    <RecordDialog
      open={open}
      onOpenChange={onOpenChange}
      record={event}
      defaults={{ title: "", date: "", description: "", context }}
      newTitle="Nouvel événement"
      editTitle="Modifier l'événement"
      select={{ name: "context", label: "Contexte", options: session.contexts.map((c) => ({ value: c, label: c })) }}
      onSave={(f) => (f.id ? updateEvent(f.id, f) : addEvent(f))}
      onDelete={deleteEvent}
      testPrefix="event"
    />
  );
}
