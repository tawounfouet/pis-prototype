import { CalendarDays, Target, FileText, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStats, TODAY } from "@/data/mock";
import { toISO } from "@/lib/dates";
import { docStatus } from "@/lib/documents";

const Stat = ({ icon: Icon, label, value, testId }) => (
  <div data-testid={testId} className="pis-card flex items-center gap-4 bg-white border border-[var(--pis-border)] rounded-lg px-3 py-3 hover:-translate-y-0.5 transition-transform duration-200">
    <div className="w-11 h-11 rounded-md bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center">
      <Icon size={22} strokeWidth={1.7} />
    </div>
    <div>
      <div className="text-[13px] font-semibold text-slate-800">{label}</div>
      <div className="text-[19px] font-bold text-slate-900 leading-tight" data-testid={`${testId}-value`}>{value}</div>
    </div>
  </div>
);

export default function StatCards() {
  const { contextEvents, contextGoals: goals, documents } = useApp();
  const upcoming = contextEvents.filter((e) => e.date >= toISO(TODAY)).length;
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      <Stat testId="stat-upcoming" icon={CalendarDays} label="À venir" value={upcoming} />
      <Stat testId="stat-goals" icon={Target} label="Objectifs actifs" value={goals.filter((g) => !g.done).length} />
      <Stat testId="stat-documents" icon={FileText} label="Documents à vérifier" value={documents.filter((d) => docStatus(d).check).length} />
      <Stat testId="stat-quality" icon={ShieldCheck} label="Qualité des données" value={`${mockStats.dataQuality} %`} />
    </div>
  );
}
