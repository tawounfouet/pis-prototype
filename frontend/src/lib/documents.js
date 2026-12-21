import { TODAY } from "@/data/mock";
import { toISO } from "@/lib/dates";

const today = toISO(TODAY);
const soon = toISO(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 30));

export const docStatus = (d) => {
  if (d.date && d.date < today) return { key: "expired", label: "Expiré", check: true };
  if (d.date && d.date <= soon) return { key: "soon", label: "Expire bientôt", check: true };
  if (d.flagged) return { key: "flagged", label: "À vérifier", check: true };
  return { key: "ok", label: "À jour", check: false };
};
